import { NextResponse } from "next/server";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";
import { getCfEnv } from "@/lib/d1";

const MAX_PAGES = 5;
const MAX_IMAGE_CHARS = 2_400_000;

export async function POST(request: Request) {
  try {
    const burst = await checkApiRateLimit(request, { scope: "ai_ocr_min", limit: 4, windowSec: 60 });
    if (!burst.allowed) {
      return rateLimitErrorResponse(burst, "Too many OCR requests. Please wait 1 minute and retry.");
    }
    const daily = await checkApiRateLimit(request, { scope: "ai_ocr_day", limit: 15, windowSec: 86400 });
    if (!daily.allowed) {
      return rateLimitErrorResponse(daily, "Daily Vision OCR quota reached. Native text PDFs remain unlimited locally.");
    }

    const body = (await request.json().catch(() => ({}))) as {
      pages?: unknown;
      regionHint?: string;
    };

    if (!Array.isArray(body.pages) || body.pages.length === 0) {
      return NextResponse.json({ ok: false, error: "Provide 1 to 5 rendered JPEG/PNG statement pages." }, { status: 400 });
    }

    const validPages: string[] = [];
    for (const raw of body.pages.slice(0, MAX_PAGES)) {
      if (
        typeof raw === "string" &&
        raw.length <= MAX_IMAGE_CHARS &&
        /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(raw)
      ) {
        validPages.push(raw);
      }
    }

    if (validPages.length === 0) {
      return NextResponse.json({ ok: false, error: "Invalid image data URL format for OCR." }, { status: 400 });
    }

    const env = (await getCfEnv()) as Record<string, string | undefined>;
    const grsKey = (env.GRSAI_API_KEY || process.env.GRSAI_API_KEY || "").trim();
    if (!grsKey) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Vision OCR engine key is not enabled on this preview instance. You can still paste OCR text directly into the 'Paste Statement Text' tab.",
        },
        { status: 503 }
      );
    }

    const base = (env.GRSAI_BASE_URL || process.env.GRSAI_BASE_URL || "https://grsaiapi.com")
      .trim()
      .replace(/\/$/, "");
    const regionHint = (body.regionHint || "auto").slice(0, 16);

    const systemPrompt = `You are a precision bank statement OCR transcriber (region hint: ${regionHint}).
Extract EVERY transaction line plus any Opening Balance / Beginning Balance and Closing Balance / Ending Balance from the bank statement image(s).
Rules:
1. Output PLAIN TEXT LINES ONLY — NO markdown fences, NO commentary, NO explanations.
2. Put each transaction on one line separated by two spaces: DATE  DESCRIPTION  SIGNED_AMOUNT  RUNNING_BALANCE
3. Keep exact dates, decimal separators, currency symbols, and minus signs (-) for debits/withdrawals.
4. Preserve Opening Balance and Closing Balance lines if printed so our local Δ 0.00 audit engine can mathematically verify every row.
5. Never invent or hallucinate rows.`;

    const userContent: Array<{ type: "text"; text: string } | { type: "image_url"; image_url: { url: string } }> = [
      {
        type: "text",
        text: `Transcribe all bank transactions from these ${validPages.length} scanned statement page(s) in chronological order as plain text lines.`,
      },
      ...validPages.map((url) => ({
        type: "image_url" as const,
        image_url: { url },
      })),
    ];

    for (const model of ["gemini-2.5-flash", "gemini-3.5-flash"]) {
      try {
        const res = await fetch(`${base}/v1/chat/completions`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${grsKey}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userContent },
            ],
            max_tokens: 4000,
            temperature: 0.05,
          }),
        });
        if (!res.ok) continue;
        const json = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const rawText = (json.choices?.[0]?.message?.content || "")
          .replace(/^```[a-z]*\n?/i, "")
          .replace(/\n?```$/i, "")
          .trim();
        if (rawText.length >= 12) {
          return NextResponse.json({
            ok: true,
            text: rawText,
            pagesProcessed: validPages.length,
            source: "vision-ocr",
            model,
          });
        }
      } catch {
        // try next fallback model
      }
    }

    return NextResponse.json(
      { ok: false, error: "Vision OCR provider timed out or returned empty text. Please try again or paste text." },
      { status: 502 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Scanned PDF OCR processing failed." }, { status: 500 });
  }
}

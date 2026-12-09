import { NextResponse } from "next/server";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

type ChartOfAccounts = "SKR03" | "SKR04" | "QuickBooks" | "Xero" | "freee";

interface InputRow {
  id: string;
  description: string;
  direction: "debit" | "credit";
}

interface RowMapping {
  id: string;
  category: string;
  accountCode: string;
  vatSuggestion: string;
}

function deterministicClassify(row: InputRow, coa: ChartOfAccounts): RowMapping {
  const d = row.description.toLowerCase();

  const pick = (
    cat: string,
    codes: Record<ChartOfAccounts, string>,
    vat: string
  ): RowMapping => ({
    id: row.id,
    category: cat,
    accountCode: codes[coa],
    vatSuggestion: vat,
  });

  if (row.direction === "credit") {
    if (/stripe|paypal|customer|invoice|rechnung|zahlung|sales|shopify|amazon pay|client|振込|売上/.test(d)) {
      return pick("Sales Revenue", { SKR03: "8400", SKR04: "4400", QuickBooks: "4000 Sales", Xero: "200 Sales", freee: "売上高" }, "19% / Std VAT");
    }
    if (/refund|erstattung|return|返金/.test(d)) {
      return pick("Refund / Credit", { SKR03: "1360", SKR04: "1460", QuickBooks: "4900 Refunds", Xero: "260 Other", freee: "雑収入" }, "0% Exempt");
    }
    return pick("Other Operating Income", { SKR03: "8100", SKR04: "4100", QuickBooks: "4100 Income", Xero: "260 Other", freee: "雑収入" }, "Verify VAT");
  }

  if (/aws|amazon web|google cloud|cloudflare|figma|notion|github|openai|slack|zoom|adobe|microsoft|hetzner|vercel|saas/.test(d)) {
    return pick("Software & Cloud SaaS", { SKR03: "4964", SKR04: "6805", QuickBooks: "6200 Software", Xero: "463 IT Software", freee: "通信費" }, "Reverse Charge 19%");
  }
  if (/db bahn|deutsche bahn|lufthansa|uber|bolt|shell|aral|hotel|airbnb|booking|flight|train|taxi|jr |新幹線|交通/.test(d)) {
    return pick("Business Travel", { SKR03: "4670", SKR04: "6670", QuickBooks: "6400 Travel", Xero: "493 Travel", freee: "旅費交通費" }, "7% / 19% VAT");
  }
  if (/miete|rent|wework|regus|office space|家賃/.test(d)) {
    return pick("Office Rent", { SKR03: "4210", SKR04: "6310", QuickBooks: "6300 Rent", Xero: "469 Rent", freee: "地代家賃" }, "0% / 19% VAT");
  }
  if (/gehalt|payroll|salary|lohn|sozialversicherung|給与/.test(d)) {
    return pick("Payroll & Wages", { SKR03: "4120", SKR04: "6020", QuickBooks: "6100 Payroll", Xero: "477 Wages", freee: "給与手当" }, "0% Non-VAT");
  }
  if (/finanzamt|steuer|tax|irs|hmrc|urssaf|税務署/.test(d)) {
    return pick("Taxes & Duties", { SKR03: "1780", SKR04: "3820", QuickBooks: "2200 Tax Payable", Xero: "820 VAT/Tax", freee: "租税公課" }, "0% Non-VAT");
  }
  if (/telekom|vodafone|o2|orange|verizon|at&t|ntt|softbank|internet|mobile/.test(d)) {
    return pick("Telecom & Internet", { SKR03: "4920", SKR04: "6805", QuickBooks: "6500 Utilities", Xero: "489 Telephone", freee: "通信費" }, "19% / Std VAT");
  }
  if (/gebühr|fee|kontoführung|bank charge|commission|手数料/.test(d)) {
    return pick("Bank Charges", { SKR03: "4970", SKR04: "6855", QuickBooks: "6050 Bank Fees", Xero: "404 Bank Fees", freee: "支払手数料" }, "0% Exempt");
  }
  if (/rewe|edeka|starbucks|cafe|restaurant|bakery|lunch|coffee|飲食/.test(d)) {
    return pick("Meals & Entertainment", { SKR03: "4650", SKR04: "6640", QuickBooks: "6150 Meals", Xero: "420 Entertainment", freee: "会議費・交際費" }, "7% / 19% VAT");
  }
  if (/amazon|staples|ikea|office|paper|print|post|dhl|ups|fedex|消耗品/.test(d)) {
    return pick("Office Supplies & Shipping", { SKR03: "4930", SKR04: "6815", QuickBooks: "6250 Office", Xero: "461 Printing", freee: "消耗品費" }, "19% / Std VAT");
  }

  return pick("General Operating Expense", { SKR03: "4900", SKR04: "6300", QuickBooks: "6900 Misc Expense", Xero: "429 General", freee: "雑費" }, "Verify VAT");
}

export async function POST(request: Request) {
  try {
    const burst = await checkApiRateLimit(request, { scope: "ai_cat_min", limit: 6, windowSec: 60 });
    if (!burst.allowed) {
      return rateLimitErrorResponse(burst, "Too many AI categorization requests. Please wait a moment and try again.");
    }
    const daily = await checkApiRateLimit(request, { scope: "ai_cat_day", limit: 20, windowSec: 86400 });
    if (!daily.allowed) {
      return rateLimitErrorResponse(daily, "Daily AI categorization limit reached. Classic Local Parser remains unlimited.");
    }

    const body = (await request.json().catch(() => ({}))) as {
      rows?: InputRow[];
      chartOfAccounts?: ChartOfAccounts;
    };
    const rows = Array.isArray(body.rows) ? body.rows.slice(0, 60) : [];
    const coa: ChartOfAccounts = body.chartOfAccounts || "SKR03";

    if (rows.length === 0) {
      return NextResponse.json({ error: "No transaction rows provided." }, { status: 400 });
    }

    const fallback = rows.map((r) => deterministicClassify(r, coa));
    const grsKey = (process.env.GRSAI_API_KEY || "").trim();
    if (!grsKey) {
      return NextResponse.json({ mappings: fallback, source: "smart-local" });
    }

    const base = (process.env.GRSAI_BASE_URL || "https://grsaiapi.com").trim().replace(/\/$/, "");
    const systemPrompt = `You are a bookkeeping assistant for ${coa}. Classify each privacy-redacted bank transaction into JSON array ONLY (no markdown fences):
[{"id": string, "category": string, "accountCode": string, "vatSuggestion": string}]
Keep category concise (2-4 words) and accountCode valid for ${coa}.`;

    for (const model of ["gemini-2.5-flash", "gemini-3.5-flash", "gpt-5.6-sol"]) {
      try {
        const res = await fetch(`${base}/v1/chat/completions`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${grsKey}` },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: JSON.stringify(rows) },
            ],
            max_tokens: 1200,
            temperature: 0.1,
          }),
          signal: AbortSignal.timeout(15_000),
        });
        if (!res.ok) continue;
        const data = (await res.json().catch(() => ({}))) as { choices?: Array<{ message?: { content?: string } }> };
        const content = data?.choices?.[0]?.message?.content?.trim();
        if (!content) continue;
        const arrMatch = content.match(/\[[\s\S]*\]/);
        if (!arrMatch) continue;
        const parsed = JSON.parse(arrMatch[0]) as RowMapping[];
        if (!Array.isArray(parsed) || parsed.length === 0) continue;

        const mapById = new Map(parsed.map((m) => [String(m.id), m]));
        const merged = fallback.map((fb) => {
          const hit = mapById.get(fb.id);
          if (!hit || !hit.category || !hit.accountCode) return fb;
          return {
            id: fb.id,
            category: String(hit.category).slice(0, 40),
            accountCode: String(hit.accountCode).slice(0, 28),
            vatSuggestion: String(hit.vatSuggestion || fb.vatSuggestion).slice(0, 28),
          };
        });
        return NextResponse.json({ mappings: merged, source: "ai" });
      } catch {
        continue;
      }
    }

    return NextResponse.json({ mappings: fallback, source: "smart-local" });
  } catch {
    return NextResponse.json({ error: "Auto-categorization failed." }, { status: 500 });
  }
}

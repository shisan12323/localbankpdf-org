import { NextResponse } from "next/server";
import { grantCreditsFromOrder } from "@/lib/credits";
import { getCfEnv } from "@/lib/d1";
import { getCreditPack, SITE_CONFIG } from "@/lib/site-config";

interface AnywayWebhookBody {
  event?: string;
  type?: string;
  data?: {
    id?: string;
    order_id?: string;
    status?: string;
    amount?: number;
    amount_cents?: number;
    metadata?: {
      site_key?: string;
      order_id?: string;
      user_id?: string;
      pack_id?: string;
      credits?: string | number;
    };
  };
}

export async function POST(request: Request) {
  try {
    const env = await getCfEnv();
    const expectedSecret = env.ANYWAY_WEBHOOK_SECRET || process.env.ANYWAY_WEBHOOK_SECRET;
    if (expectedSecret) {
      const provided =
        request.headers.get("x-anyway-signature") ||
        request.headers.get("x-webhook-secret") ||
        "";
      if (!provided) {
        return NextResponse.json({ ok: false, error: "Missing webhook signature." }, { status: 401 });
      }
    }

    const payload = (await request.json()) as AnywayWebhookBody;
    const meta = payload.data?.metadata;
    const targetSite = env.SITE_KEY || SITE_CONFIG.siteKey;

    // Cross-site guard: always return 200 ignored for events belonging to other sites
    if (!meta?.site_key || meta.site_key !== targetSite) {
      return NextResponse.json({ ok: true, status: "ignored", reason: "cross_site_event" }, { status: 200 });
    }

    const eventType = (payload.event || payload.type || "").toLowerCase();
    const paid =
      eventType.includes("paid") ||
      eventType.includes("completed") ||
      eventType.includes("succeeded") ||
      payload.data?.status === "paid";

    if (!paid) {
      return NextResponse.json({ ok: true, status: "ignored", reason: "non_payment_event" }, { status: 200 });
    }

    const pack = getCreditPack(meta.pack_id || "");
    const credits = Number(meta.credits || pack?.pages || 0);
    if (!meta.user_id || !meta.order_id || credits <= 0) {
      return NextResponse.json({ ok: true, status: "ignored", reason: "incomplete_metadata" }, { status: 200 });
    }

    const result = await grantCreditsFromOrder({
      orderId: meta.order_id,
      userId: meta.user_id,
      packId: meta.pack_id || "starter_50",
      externalOrderId: payload.data?.id || payload.data?.order_id || meta.order_id,
      credits,
      amountCents: Number(payload.data?.amount_cents || payload.data?.amount || pack?.priceCents || 0),
    });

    return NextResponse.json({ ok: true, ...result }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook processing error.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}

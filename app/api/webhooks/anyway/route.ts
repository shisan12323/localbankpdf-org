import { NextResponse } from "next/server";
import { grantCreditsFromOrder } from "@/lib/credits";
import { getCfEnv } from "@/lib/d1";
import { getCreditPack, SITE_CONFIG } from "@/lib/site-config";
import {
  fetchAnywayOrderAuthoritative,
  parseAnywayProductMap,
  verifyAnywayWebhookEd25519,
} from "@/lib/anyway-protocol";

export async function POST(request: Request) {
  try {
    const env = await getCfEnv();
    const rawBuffer = new Uint8Array(await request.arrayBuffer());
    const signingKeyUrl =
      env.ANYWAY_WEBHOOK_SIGNING_KEY_URL || process.env.ANYWAY_WEBHOOK_SIGNING_KEY_URL;

    const sigCheck = await verifyAnywayWebhookEd25519({
      rawBody: rawBuffer,
      webhookId: request.headers.get("webhook-id"),
      webhookTimestamp: request.headers.get("webhook-timestamp"),
      webhookSignature: request.headers.get("webhook-signature"),
      signingKeyUrl,
    });
    if (!sigCheck.valid) {
      return NextResponse.json({ ok: false, error: sigCheck.reason }, { status: sigCheck.status });
    }

    const payload = JSON.parse(new TextDecoder().decode(rawBuffer)) as {
      event?: string;
      type?: string;
      data?: {
        id?: string;
        orderId?: string;
        orgId?: string;
        merchantReference?: string;
        productId?: string;
        product?: { id?: string; productId?: string };
        metadata?: {
          site_key?: string;
          order_id?: string;
          user_id?: string;
          pack_id?: string;
          credits?: string | number;
        };
      };
    };

    const expectedOrgId = (env.ANYWAY_ORG_ID || process.env.ANYWAY_ORG_ID || "").trim();
    if (expectedOrgId && payload.data?.orgId && payload.data.orgId !== expectedOrgId) {
      return NextResponse.json({ ok: false, error: "org_mismatch" }, { status: 403 });
    }

    const targetSite = env.SITE_KEY || SITE_CONFIG.siteKey;
    const productMap = parseAnywayProductMap(env.ANYWAY_PRODUCT_MAP || process.env.ANYWAY_PRODUCT_MAP);
    const ownProductIds = new Set(Object.values(productMap).map((p) => p.productId));
    const eventProductId =
      payload.data?.product?.id || payload.data?.product?.productId || payload.data?.productId || "";
    const meta = payload.data?.metadata;

    // Cross-site broadcast guard inside shared org
    if (
      (meta?.site_key && meta.site_key !== targetSite) ||
      (ownProductIds.size > 0 && eventProductId && !ownProductIds.has(eventProductId))
    ) {
      return NextResponse.json({ ok: true, received: true, ignored: "other_site_order" }, { status: 200 });
    }

    const eventType = (payload.event || payload.type || "").toLowerCase();
    if (eventType !== "order.paid" && eventType !== "checkout.session.completed" && eventType !== "payment.succeeded") {
      return NextResponse.json({ ok: true, received: true, ignored: "non_payment_event" }, { status: 200 });
    }

    const apiKey =
      env.ANYWAY_API_KEY ||
      env.ANYWAY_MERCHANT_API_KEY ||
      process.env.ANYWAY_API_KEY ||
      process.env.ANYWAY_MERCHANT_API_KEY;
    const apiBase = env.ANYWAY_MERCHANT_API_BASE_URL || process.env.ANYWAY_MERCHANT_API_BASE_URL;
    const remoteOrderId = payload.data?.orderId || payload.data?.id || "";
    if (!apiKey || !remoteOrderId) {
      return NextResponse.json({ ok: false, error: "missing_order_or_api_key" }, { status: 503 });
    }

    const remoteOrder = await fetchAnywayOrderAuthoritative({
      apiKey,
      merchantApiBaseUrl: apiBase,
      orderId: remoteOrderId,
    });
    if ((remoteOrder.status || "").toUpperCase() !== "PAID") {
      return NextResponse.json({ ok: true, received: true, ignored: "order_not_paid" }, { status: 200 });
    }
    if (expectedOrgId && remoteOrder.orgId && remoteOrder.orgId !== expectedOrgId) {
      return NextResponse.json({ ok: false, error: "authoritative_org_mismatch" }, { status: 403 });
    }
    const remoteProductId =
      remoteOrder.product?.id || remoteOrder.product?.productId || remoteOrder.productId || "";
    if (ownProductIds.size > 0 && remoteProductId && !ownProductIds.has(remoteProductId)) {
      return NextResponse.json({ ok: true, received: true, ignored: "other_site_order" }, { status: 200 });
    }

    const orderMeta = remoteOrder.metadata || meta || {};
    const pack = getCreditPack(orderMeta.pack_id || "");
    const credits = Number(orderMeta.credits || pack?.pages || 0);
    const localOrderId = remoteOrder.merchantReference || orderMeta.order_id || payload.data?.merchantReference || "";
    const userId = orderMeta.user_id || "";
    if (!localOrderId || !userId || credits <= 0) {
      return NextResponse.json({ ok: true, received: true, ignored: "incomplete_metadata" }, { status: 200 });
    }

    const result = await grantCreditsFromOrder({
      orderId: localOrderId,
      userId,
      packId: orderMeta.pack_id || "starter_50",
      externalOrderId: remoteOrder.orderId || remoteOrder.id || remoteOrderId,
      credits,
      amountCents: pack?.priceCents || Number(remoteOrder.amountCents || 0),
    });

    return NextResponse.json({ ok: true, received: true, ...result }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook processing error.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}

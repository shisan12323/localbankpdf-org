import { getCfEnv, getD1, getMemoryFallback } from "@/lib/d1";
import { getCreditPack, SITE_CONFIG, type CreditPack } from "@/lib/site-config";
import {
  createAnywayCheckoutSessionOfficial,
  parseAnywayProductMap,
} from "@/lib/anyway-protocol";

function randomId(prefix: string): string {
  const buf = new Uint8Array(8);
  crypto.getRandomValues(buf);
  return `${prefix}_${Array.from(buf).map((b) => b.toString(16).padStart(2, "0")).join("")}`;
}

export async function deductCredits(
  userId: string,
  amount: number,
  reason: string,
  referenceId?: string
): Promise<{ ok: boolean; balanceAfter: number; error?: string }> {
  const pages = Math.max(1, Math.floor(amount));
  const now = new Date().toISOString();
  const db = await getD1();

  if (db) {
    const user = await db
      .prepare("SELECT credits FROM users WHERE id = ?")
      .bind(userId)
      .first<{ credits: number }>();
    if (!user) return { ok: false, balanceAfter: 0, error: "Account not found." };
    if (user.credits < pages) {
      return { ok: false, balanceAfter: user.credits, error: "Insufficient page credits." };
    }
    const nextBalance = user.credits - pages;
    await db
      .prepare("UPDATE users SET credits = ?, updated_at = ? WHERE id = ?")
      .bind(nextBalance, now, userId)
      .run();
    await db
      .prepare(
        "INSERT INTO credit_ledger (id, user_id, delta, balance_after, reason, reference_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      )
      .bind(randomId("led"), userId, -pages, nextBalance, reason, referenceId || null, now)
      .run();
    return { ok: true, balanceAfter: nextBalance };
  }

  const mem = getMemoryFallback().users.get(userId);
  if (!mem) return { ok: false, balanceAfter: 0, error: "Account not found." };
  if (mem.credits < pages) {
    return { ok: false, balanceAfter: mem.credits, error: "Insufficient page credits." };
  }
  mem.credits -= pages;
  return { ok: true, balanceAfter: mem.credits };
}

export async function grantCreditsFromOrder(params: {
  orderId: string;
  userId: string;
  packId: string;
  externalOrderId: string;
  credits: number;
  amountCents: number;
}): Promise<{ granted: boolean; duplicate?: boolean }> {
  const now = new Date().toISOString();
  const db = await getD1();

  if (db) {
    const existing = await db
      .prepare("SELECT id, status FROM orders WHERE external_order_id = ? OR id = ?")
      .bind(params.externalOrderId, params.orderId)
      .first<{ id: string; status: string }>();

    if (existing && existing.status === "paid") {
      return { granted: false, duplicate: true };
    }

    if (existing) {
      await db
        .prepare("UPDATE orders SET status = 'paid', external_order_id = ?, updated_at = ? WHERE id = ?")
        .bind(params.externalOrderId, now, existing.id)
        .run();
    } else {
      await db
        .prepare(
          "INSERT INTO orders (id, user_id, pack_id, provider, external_order_id, amount_cents, currency, credits_granted, status, site_key, created_at, updated_at) VALUES (?, ?, ?, 'anyway', ?, ?, 'USD', ?, 'paid', ?, ?, ?)"
        )
        .bind(
          params.orderId,
          params.userId,
          params.packId,
          params.externalOrderId,
          params.amountCents,
          params.credits,
          SITE_CONFIG.siteKey,
          now,
          now
        )
        .run();
    }

    const user = await db
      .prepare("SELECT credits FROM users WHERE id = ?")
      .bind(params.userId)
      .first<{ credits: number }>();

    if (user) {
      const nextBalance = user.credits + params.credits;
      await db
        .prepare("UPDATE users SET credits = ?, updated_at = ? WHERE id = ?")
        .bind(nextBalance, now, params.userId)
        .run();
      await db
        .prepare(
          "INSERT INTO credit_ledger (id, user_id, delta, balance_after, reason, reference_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(randomId("led"), params.userId, params.credits, nextBalance, `pack_${params.packId}`, params.externalOrderId, now)
        .run();
    }
    return { granted: true };
  }

  const mem = getMemoryFallback();
  const existing = mem.orders.get(params.orderId);
  if (existing && existing.status === "paid") {
    return { granted: false, duplicate: true };
  }
  mem.orders.set(params.orderId, {
    id: params.orderId,
    user_id: params.userId,
    pack_id: params.packId,
    external_order_id: params.externalOrderId,
    amount_cents: params.amountCents,
    currency: "USD",
    credits_granted: params.credits,
    status: "paid",
    site_key: SITE_CONFIG.siteKey,
    created_at: now,
  });
  const user = mem.users.get(params.userId);
  if (user) {
    user.credits += params.credits;
  }
  return { granted: true };
}

export interface CheckoutSessionResult {
  orderId: string;
  checkoutUrl: string | null;
  pack: CreditPack;
  mode: "anyway_live" | "configuration_required";
  message?: string;
}

export function sanitizeReturnPath(raw?: string): string {
  if (!raw || typeof raw !== "string") return "/pricing";
  const cleaned = raw.trim().split("?")[0].split("#")[0];
  if (!/^\/[a-zA-Z0-9/_-]{0,160}$/.test(cleaned) || cleaned.startsWith("//")) return "/pricing";
  return cleaned || "/pricing";
}

export async function getOrderStatusForUser(orderId: string, userId: string): Promise<{
  found: boolean;
  paid: boolean;
  status: string;
  amountCents: number;
  packId: string;
  credits: number;
}> {
  const db = await getD1();
  if (db) {
    const row = await db
      .prepare("SELECT id, user_id, pack_id, credits_granted, amount_cents, status FROM orders WHERE id = ?")
      .bind(orderId)
      .first<{ id: string; user_id: string; pack_id: string; credits_granted: number; amount_cents: number; status: string }>();
    if (!row || row.user_id !== userId) {
      return { found: false, paid: false, status: "not_found", amountCents: 0, packId: "", credits: 0 };
    }
    return {
      found: true,
      paid: row.status === "paid",
      status: row.status,
      amountCents: Number(row.amount_cents || 0),
      packId: row.pack_id || "",
      credits: Number(row.credits_granted || 0),
    };
  }
  const order = getMemoryFallback().orders.get(orderId);
  if (!order || order.user_id !== userId) {
    return { found: false, paid: false, status: "not_found", amountCents: 0, packId: "", credits: 0 };
  }
  return {
    found: true,
    paid: order.status === "paid",
    status: order.status,
    amountCents: Number(order.amount_cents || 0),
    packId: order.pack_id || "",
    credits: Number(order.credits_granted || 0),
  };
}

export async function createAnywayCheckout(
  userId: string,
  userEmail: string | null,
  packId: string,
  originUrl: string,
  returnTo?: string,
  attribution?: Record<string, string>
): Promise<CheckoutSessionResult> {
  const pack = getCreditPack(packId);
  if (!pack) {
    throw new Error("Selected credit pack was not found.");
  }

  const orderId = randomId("ord");
  const now = new Date().toISOString();
  const db = await getD1();

  if (db) {
    await db
      .prepare(
        "INSERT INTO orders (id, user_id, pack_id, provider, amount_cents, currency, credits_granted, status, site_key, created_at, updated_at) VALUES (?, ?, ?, 'anyway', ?, 'USD', ?, 'pending', ?, ?, ?)"
      )
      .bind(orderId, userId, pack.id, pack.priceCents, pack.pages, SITE_CONFIG.siteKey, now, now)
      .run();
  } else {
    getMemoryFallback().orders.set(orderId, {
      id: orderId,
      user_id: userId,
      pack_id: pack.id,
      external_order_id: null,
      amount_cents: pack.priceCents,
      currency: "USD",
      credits_granted: pack.pages,
      status: "pending",
      site_key: SITE_CONFIG.siteKey,
      created_at: now,
    });
  }

  const env = await getCfEnv();
  const apiKey =
    env.ANYWAY_API_KEY ||
    env.ANYWAY_MERCHANT_API_KEY ||
    process.env.ANYWAY_API_KEY ||
    process.env.ANYWAY_MERCHANT_API_KEY;
  const orgId = env.ANYWAY_ORG_ID || process.env.ANYWAY_ORG_ID;
  const apiBase =
    env.ANYWAY_MERCHANT_API_BASE_URL ||
    process.env.ANYWAY_MERCHANT_API_BASE_URL ||
    "https://merchant-api-prod.anyway.sh";

  const productMap = parseAnywayProductMap(
    env.ANYWAY_PRODUCT_MAP || process.env.ANYWAY_PRODUCT_MAP
  );
  const mapped = productMap[pack.id];
  if (!apiKey || !orgId || !mapped?.productId) {
    return {
      orderId,
      checkoutUrl: null,
      pack,
      mode: "configuration_required",
      message:
        "Checkout merchant credentials are not configured in this environment yet. Order reference recorded locally.",
    };
  }

  const safeReturn = sanitizeReturnPath(returnTo);
  const metadata: Record<string, string> = {
    site_key: SITE_CONFIG.siteKey,
    order_id: orderId,
    user_id: userId,
    pack_id: pack.id,
    credits: String(pack.pages),
    return_to: safeReturn,
  };
  if (attribution) {
    for (const [k, v] of Object.entries(attribution)) {
      if (v && /^[a-z0-9_]{2,24}$/i.test(k)) {
        metadata[k] = String(v).slice(0, 120);
      }
    }
  }

  const session = await createAnywayCheckoutSessionOfficial({
    apiKey,
    merchantApiBaseUrl: apiBase,
    productId: mapped.productId,
    amountCents: pack.priceCents,
    currency: "USD",
    merchantReference: orderId,
    customerEmail: userEmail,
    successUrl: `${originUrl}${safeReturn}?checkout=success&order=${orderId}`,
    cancelUrl: `${originUrl}${safeReturn}?checkout=cancelled`,
    metadata,
  });

  if (db && session.sessionId) {
    await db
      .prepare("UPDATE orders SET external_order_id = COALESCE(external_order_id, ?), updated_at = ? WHERE id = ?")
      .bind(session.sessionId, new Date().toISOString(), orderId)
      .run();
  }

  return {
    orderId,
    checkoutUrl: session.checkoutUrl,
    pack,
    mode: "anyway_live",
  };
}

import { cookies } from "next/headers";
import { getCfEnv, getD1, getMemoryFallback, type MemoryUser } from "@/lib/d1";
import { SITE_CONFIG } from "@/lib/site-config";
import { evaluateFreeTrialGrant, recordTrialSignalAndSealDevice } from "@/lib/anti-abuse";

export const SESSION_COOKIE_NAME = "lb_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days

export interface SessionUser {
  id: string;
  email: string | null;
  displayName: string;
  isGuest: boolean;
  credits: number;
  createdAt: string;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function randomHex(byteLength = 16): string {
  const buf = new Uint8Array(byteLength);
  crypto.getRandomValues(buf);
  return bytesToHex(buf);
}

async function getHmacSecret(): Promise<string> {
  const env = await getCfEnv();
  return env.AUTH_SECRET || process.env.AUTH_SECRET || "localbankpdf-vault-hmac-dev-key-v1";
}

export async function hashPassword(password: string, existingSalt?: string): Promise<{ hash: string; salt: string }> {
  const salt = existingSalt || randomHex(16);
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const saltBytes = hexToBytes(salt);
  const saltBuf = new ArrayBuffer(saltBytes.byteLength);
  new Uint8Array(saltBuf).set(saltBytes);
  const derived = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBuf,
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );
  return { hash: bytesToHex(new Uint8Array(derived)), salt };
}

export async function verifyPassword(password: string, expectedHash: string, salt: string): Promise<boolean> {
  const { hash } = await hashPassword(password, salt);
  if (hash.length !== expectedHash.length) return false;
  let diff = 0;
  for (let i = 0; i < hash.length; i++) {
    diff |= hash.charCodeAt(i) ^ expectedHash.charCodeAt(i);
  }
  return diff === 0;
}

async function signPayload(payloadB64: string): Promise<string> {
  const secret = await getHmacSecret();
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payloadB64));
  return bytesToHex(new Uint8Array(sig));
}

export interface SessionTokenPayload {
  uid: string;
  exp: number;
  em?: string | null;
  dn?: string;
  g?: boolean;
  cr?: number;
}

export async function createSessionToken(
  userId: string,
  meta?: { email?: string | null; displayName?: string; isGuest?: boolean; credits?: number }
): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = JSON.stringify({
    uid: userId,
    exp,
    jti: randomHex(8),
    em: meta?.email ?? undefined,
    dn: meta?.displayName,
    g: meta?.isGuest,
    cr: typeof meta?.credits === "number" ? meta.credits : undefined,
  });
  const b64 = Buffer.from(payload, "utf8").toString("base64url");
  const sig = await signPayload(b64);
  return `${b64}.${sig}`;
}

export async function verifySessionToken(token: string): Promise<SessionTokenPayload | null> {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [b64, sig] = parts;
  const expected = await signPayload(b64);
  if (sig.length !== expected.length) return null;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) {
    diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  if (diff !== 0) return null;
  try {
    const parsed = JSON.parse(Buffer.from(b64, "base64url").toString("utf8")) as {
      uid?: string;
      exp?: number;
      em?: string | null;
      dn?: string;
      g?: boolean;
      cr?: number;
    };
    if (!parsed.uid || !parsed.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return {
      uid: parsed.uid,
      exp: parsed.exp,
      em: parsed.em,
      dn: parsed.dn,
      g: parsed.g,
      cr: typeof parsed.cr === "number" ? parsed.cr : undefined,
    };
  } catch {
    return null;
  }
}

export async function setSessionCookie(
  userId: string,
  meta?: { email?: string | null; displayName?: string; isGuest?: boolean; credits?: number }
): Promise<void> {
  const token = await createSessionToken(userId, meta);
  const jar = await cookies();
  jar.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE_NAME);
}

function rowToSessionUser(row: {
  id: string;
  email: string | null;
  display_name: string;
  is_guest: number;
  credits: number;
  created_at: string;
}): SessionUser {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    isGuest: row.is_guest === 1,
    credits: Number(row.credits ?? 0),
    createdAt: row.created_at,
  };
}

export async function getUserById(userId: string): Promise<SessionUser | null> {
  const db = await getD1();
  if (db) {
    const row = await db
      .prepare("SELECT id, email, display_name, is_guest, credits, created_at FROM users WHERE id = ?")
      .bind(userId)
      .first<MemoryUser>();
    return row ? rowToSessionUser(row) : null;
  }
  const mem = getMemoryFallback().users.get(userId);
  return mem ? rowToSessionUser(mem) : null;
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const verified = await verifySessionToken(token);
  if (!verified) return null;

  const db = await getD1();
  if (db) {
    return getUserById(verified.uid);
  }

  // Stateless cross-isolate fallback when Cloudflare D1 is not bound yet
  const mem = getMemoryFallback();
  let row = mem.users.get(verified.uid);
  const tokenCredits = typeof verified.cr === "number" ? verified.cr : 0;
  if (!row) {
    const now = new Date().toISOString();
    row = {
      id: verified.uid,
      email: verified.em ?? null,
      password_hash: null,
      password_salt: null,
      display_name: verified.dn || `Guest Vault #${verified.uid.slice(-4).toUpperCase()}`,
      is_guest: verified.g === false ? 0 : 1,
      credits: tokenCredits,
      created_at: now,
    };
    mem.users.set(row.id, row);
  } else if (typeof verified.cr === "number" && row.credits !== verified.cr) {
    row.credits = verified.cr;
  }
  return rowToSessionUser(row);
}

export async function syncFallbackSessionCredits(user: SessionUser, newCredits: number): Promise<void> {
  const db = await getD1();
  if (db) return;
  await setSessionCookie(user.id, {
    email: user.email,
    displayName: user.displayName,
    isGuest: user.isGuest,
    credits: newCredits,
  });
}

export async function registerUser(
  emailRaw: string,
  password: string,
  displayName?: string,
  request?: Request
): Promise<SessionUser> {
  const email = emailRaw.trim().toLowerCase();
  if (!email || !email.includes("@")) {
    throw new Error("Please enter a valid email address.");
  }
  if (password.length < 8) {
    throw new Error("Password must be at least 8 characters.");
  }

  const id = `usr_${randomHex(10)}`;
  const { hash, salt } = await hashPassword(password);
  const name = (displayName || email.split("@")[0] || "Vault Member").slice(0, 64);
  const now = new Date().toISOString();
  const decision = await evaluateFreeTrialGrant({ request, email });
  const initialCredits = decision.grantCredits;

  const db = await getD1();
  if (db) {
    const existing = await db
      .prepare("SELECT id FROM users WHERE email = ?")
      .bind(email)
      .first<{ id: string }>();
    if (existing) {
      throw new Error("An account with this email already exists.");
    }
    await db
      .prepare(
        "INSERT INTO users (id, email, password_hash, password_salt, display_name, is_guest, credits, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)"
      )
      .bind(id, email, hash, salt, name, initialCredits, now, now)
      .run();
    if (initialCredits > 0) {
      await db
        .prepare(
          "INSERT INTO credit_ledger (id, user_id, delta, balance_after, reason, created_at) VALUES (?, ?, ?, ?, ?, ?)"
        )
        .bind(`led_${randomHex(8)}`, id, initialCredits, initialCredits, "welcome_bonus", now)
        .run();
    }
  } else {
    const mem = getMemoryFallback();
    for (const u of mem.users.values()) {
      if (u.email === email) {
        throw new Error("An account with this email already exists.");
      }
    }
    mem.users.set(id, {
      id,
      email,
      password_hash: hash,
      password_salt: salt,
      display_name: name,
      is_guest: 0,
      credits: initialCredits,
      created_at: now,
    });
  }

  await recordTrialSignalAndSealDevice(id, decision);
  await setSessionCookie(id, { email, displayName: name, isGuest: false, credits: initialCredits });
  return {
    id,
    email,
    displayName: name,
    isGuest: false,
    credits: initialCredits,
    createdAt: now,
  };
}

export async function loginUser(emailRaw: string, password: string): Promise<SessionUser> {
  const email = emailRaw.trim().toLowerCase();
  const db = await getD1();
  let record: MemoryUser | null = null;

  if (db) {
    record = await db
      .prepare(
        "SELECT id, email, password_hash, password_salt, display_name, is_guest, credits, created_at FROM users WHERE email = ?"
      )
      .bind(email)
      .first<MemoryUser>();
  } else {
    for (const u of getMemoryFallback().users.values()) {
      if (u.email === email) {
        record = u;
        break;
      }
    }
  }

  if (!record || !record.password_hash || !record.password_salt) {
    throw new Error("Invalid email or password.");
  }

  const valid = await verifyPassword(password, record.password_hash, record.password_salt);
  if (!valid) {
    throw new Error("Invalid email or password.");
  }

  await setSessionCookie(record.id, {
    email: record.email,
    displayName: record.display_name,
    isGuest: record.is_guest === 1,
    credits: Number(record.credits ?? 0),
  });
  return rowToSessionUser(record);
}

export async function createGuestUser(request?: Request): Promise<SessionUser> {
  const id = `gst_${randomHex(10)}`;
  const name = `Guest Vault #${id.slice(-4).toUpperCase()}`;
  const now = new Date().toISOString();
  const decision = await evaluateFreeTrialGrant({ request, email: null });
  const initialCredits = decision.grantCredits;

  const db = await getD1();
  if (db) {
    await db
      .prepare(
        "INSERT INTO users (id, email, password_hash, password_salt, display_name, is_guest, credits, created_at, updated_at) VALUES (?, NULL, NULL, NULL, ?, 1, ?, ?, ?)"
      )
      .bind(id, name, initialCredits, now, now)
      .run();
    if (initialCredits > 0) {
      await db
        .prepare(
          "INSERT INTO credit_ledger (id, user_id, delta, balance_after, reason, created_at) VALUES (?, ?, ?, ?, ?, ?)"
        )
        .bind(`led_${randomHex(8)}`, id, initialCredits, initialCredits, "guest_welcome_bonus", now)
        .run();
    }
  } else {
    getMemoryFallback().users.set(id, {
      id,
      email: null,
      password_hash: null,
      password_salt: null,
      display_name: name,
      is_guest: 1,
      credits: initialCredits,
      created_at: now,
    });
  }

  await recordTrialSignalAndSealDevice(id, decision);
  await setSessionCookie(id, { email: null, displayName: name, isGuest: true, credits: initialCredits });
  return {
    id,
    email: null,
    displayName: name,
    isGuest: true,
    credits: initialCredits,
    createdAt: now,
  };
}

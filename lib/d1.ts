import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  run(): Promise<{ success: boolean; meta?: Record<string, unknown> }>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean }>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
  batch<T = unknown>(statements: D1PreparedStatementLike[]): Promise<T[]>;
}

export interface CloudflareEnvBindings {
  DB?: D1DatabaseLike;
  R2_BUCKET?: R2BucketLike;
  AUTH_SECRET?: string;
  ANYWAY_API_KEY?: string;
  ANYWAY_MERCHANT_API_KEY?: string;
  ANYWAY_ORG_ID?: string;
  ANYWAY_MERCHANT_API_BASE_URL?: string;
  ANYWAY_WEBHOOK_SIGNING_KEY_URL?: string;
  ANYWAY_PRODUCT_MAP?: string;
  ANYWAY_WEBHOOK_SECRET?: string;
  SITE_KEY?: string;
  SITE_URL?: string;
}

export interface R2ObjectLike {
  key: string;
  size: number;
  etag?: string;
  httpMetadata?: { contentType?: string; contentDisposition?: string };
  arrayBuffer(): Promise<ArrayBuffer>;
  text(): Promise<string>;
}

export interface R2BucketLike {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | string | ReadableStream,
    options?: { httpMetadata?: { contentType?: string; contentDisposition?: string } }
  ): Promise<R2ObjectLike | null>;
  get(key: string): Promise<R2ObjectLike | null>;
  delete(key: string): Promise<void>;
}

export async function getCfEnv(): Promise<CloudflareEnvBindings> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    return (ctx?.env || {}) as CloudflareEnvBindings;
  } catch {
    return {};
  }
}

export async function getD1(): Promise<D1DatabaseLike | null> {
  const env = await getCfEnv();
  return env.DB ?? null;
}

// Graceful in-memory fallback store when D1 binding is absent (local dev / static checks)
export interface MemoryUser {
  id: string;
  email: string | null;
  password_hash: string | null;
  password_salt: string | null;
  display_name: string;
  is_guest: number;
  credits: number;
  created_at: string;
}

export interface MemoryOrder {
  id: string;
  user_id: string;
  pack_id: string;
  external_order_id: string | null;
  amount_cents: number;
  currency: string;
  credits_granted: number;
  status: string;
  site_key: string;
  created_at: string;
}

export interface MemoryConversionJob {
  id: string;
  user_id: string | null;
  preset_slug: string;
  export_format: string;
  region_detected: string;
  row_count: number;
  page_count: number;
  reconciled: number;
  discrepancy_cents: number;
  credits_used: number;
  r2_archive_key: string | null;
  created_at: string;
}

const globalFallback = globalThis as typeof globalThis & {
  __lbMem?: {
    users: Map<string, MemoryUser>;
    orders: Map<string, MemoryOrder>;
    jobs: MemoryConversionJob[];
    r2: Map<string, { data: Uint8Array; contentType: string }>;
  };
};

export function getMemoryFallback() {
  if (!globalFallback.__lbMem) {
    globalFallback.__lbMem = {
      users: new Map(),
      orders: new Map(),
      jobs: [],
      r2: new Map(),
    };
  }
  return globalFallback.__lbMem;
}

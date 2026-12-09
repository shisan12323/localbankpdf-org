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
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  SUPABASE_SCHEMA?: string;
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

function createSupabaseD1Adapter(url: string, serviceRoleKey: string, schema: string): D1DatabaseLike {
  const endpoint = `${url.replace(/\/+$/, "")}/rest/v1/rpc/d1_exec`;
  const exec = async (sql: string, params: unknown[]) => {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        "Content-Profile": schema,
        "Accept-Profile": schema,
      },
      body: JSON.stringify({
        p_sql: sql,
        p_params: params.map((v) => (v === undefined ? null : v)),
      }),
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      throw new Error(`Supabase SQL error (${res.status}): ${txt.slice(0, 220)}`);
    }
    return (await res.json()) as { rows?: Record<string, unknown>[]; changes?: number };
  };

  const makeStmt = (query: string, params: unknown[] = []): D1PreparedStatementLike => ({
    bind(...values: unknown[]) {
      return makeStmt(query, values);
    },
    async first<T = Record<string, unknown>>(colName?: string): Promise<T | null> {
      const data = await exec(query, params);
      const row = data.rows?.[0];
      if (!row) return null;
      if (colName) return (row[colName] as T) ?? null;
      return row as T;
    },
    async all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean }> {
      const data = await exec(query, params);
      return { results: (data.rows ?? []) as T[], success: true };
    },
    async run(): Promise<{ success: boolean; meta?: Record<string, unknown> }> {
      const data = await exec(query, params);
      return { success: true, meta: { changes: Number(data.changes ?? 0) } };
    },
  });

  return {
    prepare(query: string) {
      return makeStmt(query);
    },
    async batch<T = unknown>(statements: D1PreparedStatementLike[]): Promise<T[]> {
      const out: T[] = [];
      for (const s of statements) {
        out.push((await s.run()) as T);
      }
      return out;
    },
  };
}

export async function getD1(): Promise<D1DatabaseLike | null> {
  const env = await getCfEnv();
  if (env.DB) return env.DB;
  const supaUrl = env.SUPABASE_URL || process.env.SUPABASE_URL;
  const supaKey = env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supaUrl && supaKey) {
    return createSupabaseD1Adapter(supaUrl, supaKey, env.SUPABASE_SCHEMA || process.env.SUPABASE_SCHEMA || "localbankpdf");
  }
  return null;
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

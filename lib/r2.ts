import { getCfEnv, getMemoryFallback } from "@/lib/d1";

export async function putArchiveObject(
  key: string,
  content: Uint8Array | string,
  contentType: string
): Promise<{ ok: boolean; storage: "r2" | "memory"; key: string }> {
  const cleanKey = sanitizeR2Key(key);
  const env = await getCfEnv();

  if (env.R2_BUCKET) {
    await env.R2_BUCKET.put(cleanKey, content, {
      httpMetadata: {
        contentType,
        contentDisposition: `attachment; filename="${cleanKey.split("/").pop() || "export.csv"}"`,
      },
    });
    return { ok: true, storage: "r2", key: cleanKey };
  }

  const bytes = typeof content === "string" ? new TextEncoder().encode(content) : content;
  getMemoryFallback().r2.set(cleanKey, { data: bytes, contentType });
  return { ok: true, storage: "memory", key: cleanKey };
}

export async function getArchiveObject(
  key: string
): Promise<{ data: ArrayBuffer; contentType: string } | null> {
  const cleanKey = sanitizeR2Key(key);
  const env = await getCfEnv();

  if (env.R2_BUCKET) {
    const obj = await env.R2_BUCKET.get(cleanKey);
    if (!obj) return null;
    const data = await obj.arrayBuffer();
    return {
      data,
      contentType: obj.httpMetadata?.contentType || "application/octet-stream",
    };
  }

  const mem = getMemoryFallback().r2.get(cleanKey);
  if (!mem) return null;
  const copy = new Uint8Array(mem.data.byteLength);
  copy.set(mem.data);
  return { data: copy.buffer, contentType: mem.contentType };
}

export function sanitizeR2Key(raw: string): string {
  return raw
    .replace(/^\/+/, "")
    .replace(/\.\.+/g, "")
    .replace(/[^a-zA-Z0-9._/-]/g, "_");
}

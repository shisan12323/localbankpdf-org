import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getArchiveObject, sanitizeR2Key } from "@/lib/r2";

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string[] }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Authentication required." }, { status: 401 });
  }

  const { key } = await context.params;
  const fullKey = sanitizeR2Key((key || []).join("/"));

  // Enforce per-user archive namespace
  if (!fullKey.startsWith(`archives/${user.id}/`)) {
    return NextResponse.json({ ok: false, error: "Access denied." }, { status: 403 });
  }

  const obj = await getArchiveObject(fullKey);
  if (!obj) {
    return NextResponse.json({ ok: false, error: "Archive object not found." }, { status: 404 });
  }

  return new NextResponse(obj.data, {
    status: 200,
    headers: {
      "Content-Type": obj.contentType,
      "Content-Disposition": `attachment; filename="${fullKey.split("/").pop() || "export.csv"}"`,
      "Cache-Control": "private, no-store",
    },
  });
}

import { NextResponse } from "next/server";
import { createGuestUser, getCurrentUser } from "@/lib/auth";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

export async function POST(request: Request) {
  try {
    const existing = await getCurrentUser();
    if (existing) {
      return NextResponse.json({ ok: true, user: existing });
    }
    const rl = await checkApiRateLimit(request, { scope: "auth_guest", limit: 12, windowSec: 900 });
    if (!rl.allowed) {
      return rateLimitErrorResponse(rl, "Too many guest vault requests. Please wait a moment and retry.");
    }
    const user = await createGuestUser(request);
    return NextResponse.json({ ok: true, user }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not initialize guest vault.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

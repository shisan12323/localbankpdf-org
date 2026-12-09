import { NextResponse } from "next/server";
import { loginUser } from "@/lib/auth";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

export async function POST(request: Request) {
  try {
    const rl = await checkApiRateLimit(request, { scope: "auth_login", limit: 12, windowSec: 900 });
    if (!rl.allowed) {
      return rateLimitErrorResponse(rl, "Too many sign-in attempts. Please wait a few minutes and retry.");
    }
    const body = (await request.json()) as { email?: string; password?: string };
    const user = await loginUser(body.email || "", body.password || "");
    return NextResponse.json({ ok: true, user });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Sign-in failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 401 });
  }
}

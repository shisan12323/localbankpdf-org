import { NextResponse } from "next/server";
import { registerUser } from "@/lib/auth";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

export async function POST(request: Request) {
  try {
    const rl = await checkApiRateLimit(request, { scope: "auth_register", limit: 12, windowSec: 900 });
    if (!rl.allowed) {
      return rateLimitErrorResponse(rl, "Too many registration attempts. Please try again in a few minutes.");
    }
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      displayName?: string;
    };
    const user = await registerUser(body.email || "", body.password || "", body.displayName, request);
    return NextResponse.json({ ok: true, user }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Registration failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}

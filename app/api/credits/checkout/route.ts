import { NextResponse } from "next/server";
import { createGuestUser, getCurrentUser } from "@/lib/auth";
import { createAnywayCheckout } from "@/lib/credits";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { packId?: string };
    if (!body.packId) {
      return NextResponse.json({ ok: false, error: "packId is required." }, { status: 400 });
    }
    let user = await getCurrentUser();
    if (!user) {
      user = await createGuestUser();
    }
    const url = new URL(request.url);
    const origin = `${url.protocol}//${url.host}`;
    const result = await createAnywayCheckout(user.id, user.email, body.packId, origin);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unable to start checkout.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}

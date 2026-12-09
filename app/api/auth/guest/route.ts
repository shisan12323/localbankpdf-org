import { NextResponse } from "next/server";
import { createGuestUser, getCurrentUser } from "@/lib/auth";

export async function POST() {
  try {
    const existing = await getCurrentUser();
    if (existing) {
      return NextResponse.json({ ok: true, user: existing });
    }
    const user = await createGuestUser();
    return NextResponse.json({ ok: true, user }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not initialize guest vault.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

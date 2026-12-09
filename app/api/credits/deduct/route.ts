import { NextResponse } from "next/server";
import { createGuestUser, getCurrentUser, syncFallbackSessionCredits } from "@/lib/auth";
import { deductCredits } from "@/lib/credits";

export async function POST(request: Request) {
  try {
    let user = await getCurrentUser();
    if (!user) {
      user = await createGuestUser(request);
    }
    const body = (await request.json()) as {
      pages?: number;
      reason?: string;
      referenceId?: string;
    };
    const pages = Math.max(1, Number(body.pages || 1));
    const result = await deductCredits(
      user.id,
      pages,
      body.reason || "statement_export",
      body.referenceId
    );
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error, balanceAfter: result.balanceAfter },
        { status: 402 }
      );
    }
    await syncFallbackSessionCredits(user, result.balanceAfter);
    return NextResponse.json({
      ok: true,
      balanceAfter: result.balanceAfter,
      user: { ...user, credits: result.balanceAfter },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Credit deduction failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}

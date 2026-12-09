import { NextResponse } from "next/server";
import { getCurrentUser, syncFallbackSessionCredits } from "@/lib/auth";
import { deductCredits } from "@/lib/credits";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ ok: false, error: "Sign in or start a guest vault first." }, { status: 401 });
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
    return NextResponse.json({ ok: true, balanceAfter: result.balanceAfter });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Credit deduction failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}

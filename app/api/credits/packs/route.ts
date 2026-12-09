import { NextResponse } from "next/server";
import { CREDIT_PACKS } from "@/lib/site-config";

export async function GET() {
  return NextResponse.json({ ok: true, packs: CREDIT_PACKS });
}

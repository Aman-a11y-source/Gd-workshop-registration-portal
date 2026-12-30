import { NextResponse } from "next/server";
import { clearParticipantCookie } from "@/lib/session";

export async function POST() {
  await clearParticipantCookie();
  return NextResponse.json({ ok: true });
}

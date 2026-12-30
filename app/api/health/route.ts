import { NextResponse } from "next/server";
import { isMongoConfigured } from "@/lib/mongodb";
import { isSessionConfigured, isSuperuserConfigured } from "@/lib/session";

export async function GET() {
  return NextResponse.json({
    ok: true,
    dbConfigured: isMongoConfigured(),
    sessionConfigured: isSessionConfigured(),
    superuserConfigured: isSuperuserConfigured(),
  });
}

import { NextResponse } from "next/server";
import { isMongoConfigured } from "@/lib/mongodb";
import { isFirebaseAdminConfigured } from "@/lib/firebase-admin";
import { getServerFirebaseWebConfig } from "@/lib/firebase-config-server";
import { isSuperuserConfigured } from "@/lib/session";

export async function GET() {
  const firebaseClientConfigured = Boolean(getServerFirebaseWebConfig());

  return NextResponse.json({
    ok: true,
    dbConfigured: isMongoConfigured(),
    firebaseClientConfigured,
    firebaseAdminConfigured: isFirebaseAdminConfigured(),
    superuserConfigured: isSuperuserConfigured(),
  });
}

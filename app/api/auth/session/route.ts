import { NextResponse } from "next/server";
import {
  isFirebaseAdminConfigured,
  verifyFirebasePhoneToken,
} from "@/lib/firebase-admin";
import { getRegistrationsCollection, isMongoConfigured } from "@/lib/mongodb";
import { toRegistrationDTO } from "@/lib/mappers";
import { setParticipantCookie } from "@/lib/session";
import { sessionSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        {
          error:
            "Phone OTP verification server is not configured yet. Please contact the MNTC admin.",
        },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = sessionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request." },
        { status: 400 }
      );
    }

    const decoded = await verifyFirebasePhoneToken(parsed.data.idToken);
    const phone = decoded.phone_number;

    await setParticipantCookie(phone, decoded.uid);

    let registration = null;
    if (isMongoConfigured()) {
      const col = await getRegistrationsCollection();
      const existing = await col.findOne({ phone });
      if (existing) {
        registration = toRegistrationDTO(existing);
      }
    }

    return NextResponse.json({
      authenticated: true,
      phone,
      registration,
    });
  } catch (err) {
    console.error("[api/auth/session] Error:", err);
    const message =
      err instanceof Error && /expired|revoked|invalid/i.test(err.message)
        ? "OTP session expired or invalid. Please verify your phone number again."
        : "Could not verify phone session. Please try again.";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}

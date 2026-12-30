import { NextResponse } from "next/server";
import { getRegistrationsCollection, isMongoConfigured } from "@/lib/mongodb";
import { verifyPassword } from "@/lib/password";
import { isSessionConfigured, setParticipantCookie } from "@/lib/session";
import { toRegistrationDTO } from "@/lib/mappers";
import { loginSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    if (!isMongoConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured yet. Please contact the admin." },
        { status: 503 }
      );
    }
    if (!isSessionConfigured()) {
      return NextResponse.json(
        { error: "Session secret is not configured yet." },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid login details." },
        { status: 400 }
      );
    }

    const { phone, password } = parsed.data;
    const col = await getRegistrationsCollection();
    const doc = await col.findOne({ phone });

    const passwordOk =
      doc && typeof doc.passwordHash === "string"
        ? await verifyPassword(password, doc.passwordHash)
        : false;

    if (!doc || !passwordOk) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return NextResponse.json(
        { error: "Invalid mobile number or password." },
        { status: 401 }
      );
    }

    await setParticipantCookie(doc.phone, doc._id.toHexString());
    return NextResponse.json({
      registration: toRegistrationDTO(doc),
    });
  } catch (err) {
    console.error("[api/auth/login] Error:", err);
    return NextResponse.json(
      { error: "Could not sign in right now. Please try again." },
      { status: 500 }
    );
  }
}

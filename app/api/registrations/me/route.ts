import { NextResponse } from "next/server";
import { getParticipantSession } from "@/lib/session";
import { getRegistrationsCollection, isMongoConfigured } from "@/lib/mongodb";
import { toRegistrationDTO } from "@/lib/mappers";
import { registrationSchema } from "@/lib/validation";

export async function GET() {
  const session = await getParticipantSession();
  if (!session) {
    return NextResponse.json({ authenticated: false, phone: null, registration: null });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({
      authenticated: true,
      phone: session.phone,
      registration: null,
      dbConfigured: false,
    });
  }

  try {
    const col = await getRegistrationsCollection();
    const doc = await col.findOne(
      { phone: session.phone },
      { projection: { passwordHash: 0 } }
    );
    return NextResponse.json({
      authenticated: true,
      phone: session.phone,
      registration: doc ? toRegistrationDTO(doc) : null,
      dbConfigured: true,
    });
  } catch (err) {
    console.error("[api/registrations/me GET] Error:", err);
    return NextResponse.json(
      { error: "Failed to load registration details." },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getParticipantSession();
    if (!session) {
      return NextResponse.json(
        { error: "Please verify your mobile number via OTP first." },
        { status: 401 }
      );
    }

    if (!isMongoConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured yet." },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = registrationSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Please check your entries.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const col = await getRegistrationsCollection();
    const data = parsed.data;
    const updated = await col.findOneAndUpdate(
      { phone: session.phone },
      {
        $set: {
          fullName: data.fullName,
          department: data.department,
          year: data.year,
          rollNumber: data.rollNumber ?? "",
          experience: data.experience,
          bringLaptop: data.bringLaptop,
          consentContact: true as const,
          updatedAt: new Date(),
        },
      },
      { returnDocument: "after", projection: { passwordHash: 0 } }
    );

    if (!updated) {
      return NextResponse.json(
        { error: "Registration not found for this phone number." },
        { status: 404 }
      );
    }

    return NextResponse.json({ registration: toRegistrationDTO(updated) });
  } catch (err) {
    console.error("[api/registrations/me PUT] Error:", err);
    return NextResponse.json(
      { error: "Could not update your registration." },
      { status: 500 }
    );
  }
}

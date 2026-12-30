import { NextResponse } from "next/server";
import { MongoServerError } from "mongodb";
import { getRegistrationsCollection, isMongoConfigured } from "@/lib/mongodb";
import { generateRegCode } from "@/lib/reg-code";
import { hashPassword } from "@/lib/password";
import { isSessionConfigured, setParticipantCookie } from "@/lib/session";
import { toRegistrationDTO } from "@/lib/mappers";
import { registerSchema } from "@/lib/validation";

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
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Please check your details.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const col = await getRegistrationsCollection();

    const existing = await col.findOne(
      { phone: data.phone },
      { projection: { _id: 1 } }
    );
    if (existing) {
      return NextResponse.json(
        {
          error:
            "This mobile number is already registered. Switch to Sign in to view or edit your pass.",
          fieldErrors: {
            phone: "Already registered — use Sign in instead.",
          },
        },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(data.password);
    const now = new Date();

    for (let attempt = 0; attempt < 5; attempt++) {
      const regCode = generateRegCode();
      try {
        const doc = {
          regCode,
          phone: data.phone,
          passwordHash,
          fullName: data.fullName,
          department: data.department,
          year: data.year,
          rollNumber: data.rollNumber ?? "",
          experience: data.experience,
          bringLaptop: data.bringLaptop,
          consentContact: true as const,
          createdAt: now,
          updatedAt: now,
        };
        const result = await col.insertOne(doc);
        await setParticipantCookie(data.phone, result.insertedId.toHexString());
        return NextResponse.json(
          { registration: toRegistrationDTO({ _id: result.insertedId, ...doc }) },
          { status: 201 }
        );
      } catch (insertErr) {
        if (
          insertErr instanceof MongoServerError &&
          insertErr.code === 11000
        ) {
          const kp = insertErr.keyPattern ?? {};
          if ("phone" in kp) {
            return NextResponse.json(
              {
                error:
                  "This mobile number is already registered. Switch to Sign in to view or edit your pass.",
              },
              { status: 409 }
            );
          }
          continue; // regCode collision — retry
        }
        throw insertErr;
      }
    }

    return NextResponse.json(
      { error: "Could not allocate a registration ID. Please try again." },
      { status: 500 }
    );
  } catch (err) {
    console.error("[api/auth/register] Error:", err);
    return NextResponse.json(
      { error: "Something went wrong while creating your registration." },
      { status: 500 }
    );
  }
}

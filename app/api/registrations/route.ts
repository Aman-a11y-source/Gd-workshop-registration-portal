import { NextResponse } from "next/server";
import { MongoServerError } from "mongodb";
import { getParticipantSession } from "@/lib/session";
import { getRegistrationsCollection, isMongoConfigured } from "@/lib/mongodb";
import { generateRegCode } from "@/lib/reg-code";
import { toRegistrationDTO } from "@/lib/mappers";
import { registrationSchema } from "@/lib/validation";

export async function POST(req: Request) {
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
        {
          error:
            "Database is not configured yet. Please add MONGODB_URI to environment variables.",
        },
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
    const now = new Date();
    const data = parsed.data;

    // Check if already registered for this verified phone
    const existing = await col.findOne({ phone: session.phone });
    if (existing) {
      const updated = await col.findOneAndUpdate(
        { _id: existing._id },
        {
          $set: {
            fullName: data.fullName,
            department: data.department,
            year: data.year,
            rollNumber: data.rollNumber ?? "",
            experience: data.experience,
            bringLaptop: data.bringLaptop,
            consentContact: true as const,
            firebaseUid: session.uid,
            updatedAt: now,
          },
        },
        { returnDocument: "after" }
      );
      if (!updated) {
        return NextResponse.json(
          { error: "Could not update registration." },
          { status: 500 }
        );
      }
      return NextResponse.json(
        { registration: toRegistrationDTO(updated), updated: true },
        { status: 200 }
      );
    }

    // Generate collision-safe registration code (retry rare collision)
    for (let attempt = 0; attempt < 5; attempt++) {
      const regCode = generateRegCode();
      try {
        const doc = {
          regCode,
          phone: session.phone,
          firebaseUid: session.uid,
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
        return NextResponse.json(
          {
            registration: toRegistrationDTO({ _id: result.insertedId, ...doc }),
            updated: false,
          },
          { status: 201 }
        );
      } catch (insertErr) {
        if (
          insertErr instanceof MongoServerError &&
          insertErr.code === 11000
        ) {
          const keyPattern = insertErr.keyPattern ?? {};
          if ("phone" in keyPattern) {
            return NextResponse.json(
              {
                error:
                  "This phone number is already registered. Refresh to view or update your pass.",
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
      { error: "Could not allocate a registration code. Please try again." },
      { status: 500 }
    );
  } catch (err) {
    console.error("[api/registrations POST] Error:", err);
    return NextResponse.json(
      { error: "Something went wrong while saving your registration." },
      { status: 500 }
    );
  }
}

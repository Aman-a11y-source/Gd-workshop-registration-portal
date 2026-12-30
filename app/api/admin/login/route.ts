import { NextResponse } from "next/server";
import {
  isSuperuserConfigured,
  setAdminCookie,
  verifySuperuserCredentials,
} from "@/lib/session";
import { adminLoginSchema } from "@/lib/validation";

export async function POST(req: Request) {
  if (!isSuperuserConfigured()) {
    return NextResponse.json(
      {
        error:
          "Superuser credentials are not configured yet. Set SUPERUSER_PHONE, SUPERUSER_PASSWORD, and SESSION_SECRET.",
      },
      { status: 503 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = adminLoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid credentials." },
      { status: 400 }
    );
  }

  const valid = verifySuperuserCredentials(
    parsed.data.identifier,
    parsed.data.password
  );

  if (!valid) {
    // Brief constant delay to slow brute-force attempts
    await new Promise((resolve) => setTimeout(resolve, 450));
    return NextResponse.json(
      { error: "Invalid phone/ID or password." },
      { status: 401 }
    );
  }

  await setAdminCookie(parsed.data.identifier);
  return NextResponse.json({ authenticated: true });
}

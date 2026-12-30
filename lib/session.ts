import crypto from "crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { normalizePhone } from "@/lib/validation";

export const PARTICIPANT_COOKIE = "mntc_session";
export const ADMIN_COOKIE = "mntc_admin";

const PARTICIPANT_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days
const ADMIN_MAX_AGE_SEC = 60 * 60 * 24; // 24 hours

function getSecretKey(): Uint8Array {
  const raw = process.env.SESSION_SECRET?.trim();
  if (!raw || raw.length < 16) {
    throw new Error(
      "SESSION_SECRET must be set (minimum 16 characters, recommended 32+ random chars)."
    );
  }
  return new TextEncoder().encode(raw);
}

export interface ParticipantSession {
  role: "participant";
  phone: string;
  uid: string;
}

export interface AdminSession {
  role: "superuser";
  identifier: string;
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

export async function createParticipantToken(
  phone: string,
  uid: string
): Promise<string> {
  return new SignJWT({ role: "participant", phone, uid })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${PARTICIPANT_MAX_AGE_SEC}s`)
    .sign(getSecretKey());
}

export async function setParticipantCookie(
  phone: string,
  uid: string
): Promise<void> {
  const token = await createParticipantToken(phone, uid);
  const store = await cookies();
  store.set(PARTICIPANT_COOKIE, token, cookieOptions(PARTICIPANT_MAX_AGE_SEC));
}

export async function clearParticipantCookie(): Promise<void> {
  const store = await cookies();
  store.delete(PARTICIPANT_COOKIE);
}

export async function getParticipantSession(): Promise<ParticipantSession | null> {
  try {
    const store = await cookies();
    const token = store.get(PARTICIPANT_COOKIE)?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, getSecretKey());
    if (
      payload.role !== "participant" ||
      typeof payload.phone !== "string" ||
      typeof payload.uid !== "string"
    ) {
      return null;
    }
    return {
      role: "participant",
      phone: payload.phone,
      uid: payload.uid,
    };
  } catch {
    return null;
  }
}

export async function createAdminToken(identifier: string): Promise<string> {
  return new SignJWT({ role: "superuser", identifier })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${ADMIN_MAX_AGE_SEC}s`)
    .sign(getSecretKey());
}

export async function setAdminCookie(identifier: string): Promise<void> {
  const token = await createAdminToken(identifier);
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, cookieOptions(ADMIN_MAX_AGE_SEC));
}

export async function clearAdminCookie(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}

export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const store = await cookies();
    const token = store.get(ADMIN_COOKIE)?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, getSecretKey());
    if (payload.role !== "superuser" || typeof payload.identifier !== "string") {
      return null;
    }
    return {
      role: "superuser",
      identifier: payload.identifier,
    };
  } catch {
    return null;
  }
}

function safeEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function isSuperuserConfigured(): boolean {
  return Boolean(
    process.env.SUPERUSER_PHONE?.trim() &&
      process.env.SUPERUSER_PASSWORD?.length &&
      process.env.SESSION_SECRET?.trim()
  );
}

export function verifySuperuserCredentials(
  inputIdentifier: string,
  inputPassword: string
): boolean {
  const expectedId = process.env.SUPERUSER_PHONE?.trim();
  const expectedPassword = process.env.SUPERUSER_PASSWORD;
  if (!expectedId || !expectedPassword) return false;

  const normalizedInput = normalizePhone(inputIdentifier) ?? inputIdentifier.trim();
  const normalizedExpected = normalizePhone(expectedId) ?? expectedId;

  const idOk = safeEqual(normalizedInput, normalizedExpected);
  const pwOk = safeEqual(inputPassword, expectedPassword);
  return idOk && pwOk;
}

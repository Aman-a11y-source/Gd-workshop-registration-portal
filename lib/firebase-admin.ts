import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth, type DecodedIdToken } from "firebase-admin/auth";

function getAdminEnv() {
  return {
    projectId: (process.env.FIREBASE_PROJECT_ID || process.env.project_id)?.trim(),
    clientEmail: (
      process.env.FIREBASE_CLIENT_EMAIL || process.env.client_email
    )?.trim(),
    rawKey: process.env.FIREBASE_PRIVATE_KEY || process.env.private_key,
  };
}

export function isFirebaseAdminConfigured(): boolean {
  const { projectId, clientEmail, rawKey } = getAdminEnv();
  return Boolean(projectId && clientEmail && rawKey?.trim());
}

function getFirebaseAdminApp(): App {
  const existing = getApps().find((app) => app.name === "mntc-admin");
  if (existing) return existing;

  const { projectId, clientEmail, rawKey } = getAdminEnv();

  if (!projectId || !clientEmail || !rawKey) {
    throw new Error(
      "Firebase Admin SDK is not configured. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY (or project_id, client_email, private_key)."
    );
  }

  // Handle escaped newlines commonly stored in Vercel/dotenv env vars
  const privateKey = rawKey.replace(/^"|"$/g, "").replace(/\\n/g, "\n");

  return initializeApp(
    {
      credential: cert({ projectId, clientEmail, privateKey }),
    },
    "mntc-admin"
  );
}

export async function verifyFirebasePhoneToken(
  idToken: string
): Promise<DecodedIdToken & { phone_number: string }> {
  const app = getFirebaseAdminApp();
  const decoded = await getAuth(app).verifyIdToken(idToken, true);

  if (!decoded.phone_number) {
    throw new Error("This login token does not contain a verified phone number.");
  }

  return decoded as DecodedIdToken & { phone_number: string };
}

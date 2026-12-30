import type { FirebaseWebConfig } from "@/lib/firebase-client";

/**
 * Server-only helper that reads public Firebase Web config whether stored
 * under NEXT_PUBLIC_FIREBASE_* or raw Firebase snippet keys (apiKey, etc.).
 * Only public Web App config fields are returned — never Admin secrets.
 */
export function getServerFirebaseWebConfig(): FirebaseWebConfig | null {
  const apiKey = (
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY || process.env.apiKey
  )?.trim();
  const authDomain = (
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || process.env.authDomain
  )?.trim();
  const projectId = (
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || process.env.projectId
  )?.trim();
  const appId = (
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID || process.env.appId
  )?.trim();

  if (!apiKey || !authDomain || !projectId || !appId) return null;
  return { apiKey, authDomain, projectId, appId };
}

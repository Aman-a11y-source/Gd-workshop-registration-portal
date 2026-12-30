"use client";

import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

export interface FirebaseWebConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
}

function readPublicEnvConfig(): Partial<FirebaseWebConfig> {
  return {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
}

export function isFirebaseClientConfigured(
  config?: FirebaseWebConfig | null
): boolean {
  const c = config ?? readPublicEnvConfig();
  return Boolean(c.apiKey && c.authDomain && c.projectId && c.appId);
}

export function getFirebaseClientAuth(config?: FirebaseWebConfig | null): Auth {
  const c = config ?? readPublicEnvConfig();
  if (!c.apiKey || !c.authDomain || !c.projectId || !c.appId) {
    throw new Error(
      "Firebase Phone Auth is not configured yet. Add Firebase web config variables to enable real SMS OTP."
    );
  }

  const app: FirebaseApp =
    getApps().length > 0
      ? getApp()
      : initializeApp({
          apiKey: c.apiKey,
          authDomain: c.authDomain,
          projectId: c.projectId,
          appId: c.appId,
        });
  const auth = getAuth(app);
  auth.useDeviceLanguage();
  return auth;
}

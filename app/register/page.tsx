import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RegisterPortal } from "@/components/register-portal";
import { getParticipantSession } from "@/lib/session";
import { getRegistrationsCollection, isMongoConfigured } from "@/lib/mongodb";
import { isFirebaseAdminConfigured } from "@/lib/firebase-admin";
import { getServerFirebaseWebConfig } from "@/lib/firebase-config-server";
import { toRegistrationDTO } from "@/lib/mappers";
import type { RegistrationDTO } from "@/lib/types";

export const metadata: Metadata = {
  title: "Register | MNTC Graphic Design & UI/UX Workshop",
  description:
    "Sign in with your mobile number via SMS OTP to register for the MNTC Graphic Design & UI/UX Workshop at NIT Durgapur.",
};

export const dynamic = "force-dynamic";

export default async function RegisterPage() {
  const session = await getParticipantSession();
  const dbConfigured = isMongoConfigured();
  const firebaseAdminConfigured = isFirebaseAdminConfigured();
  const firebaseWebConfig = getServerFirebaseWebConfig();

  let initialRegistration: RegistrationDTO | null = null;
  if (session && dbConfigured) {
    try {
      const col = await getRegistrationsCollection();
      const doc = await col.findOne({ phone: session.phone });
      if (doc) initialRegistration = toRegistrationDTO(doc);
    } catch (err) {
      console.error("[RegisterPage] Failed to load registration:", err);
    }
  }

  return (
    <>
      <Navbar mode="subpage" />
      <main id="main" className="relative flex-1 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 mntc-grid-bg mntc-grid-mask opacity-70"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-72 w-96 rounded-full bg-[#7c3aed]/20 blur-[110px]"
          aria-hidden="true"
        />
        <div className="relative">
          <RegisterPortal
            initialPhone={session?.phone ?? null}
            initialRegistration={initialRegistration}
            dbConfigured={dbConfigured}
            firebaseAdminConfigured={firebaseAdminConfigured}
            firebaseWebConfig={firebaseWebConfig}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

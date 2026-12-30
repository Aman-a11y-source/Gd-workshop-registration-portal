import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RegisterPortal } from "@/components/register-portal";
import { getParticipantSession } from "@/lib/session";
import { getRegistrationsCollection, isMongoConfigured } from "@/lib/mongodb";
import { toRegistrationDTO } from "@/lib/mappers";
import type { RegistrationDTO } from "@/lib/types";

export const metadata: Metadata = {
  title: "Register | MNTC Graphic Design & UI/UX Workshop",
  description:
    "Register or sign in with your mobile number and password for the MNTC Graphic Design & UI/UX Workshop at NIT Durgapur.",
};

export const dynamic = "force-dynamic";

export default async function RegisterPage() {
  const session = await getParticipantSession();
  const dbConfigured = isMongoConfigured();

  let initialRegistration: RegistrationDTO | null = null;
  if (session && dbConfigured) {
    try {
      const col = await getRegistrationsCollection();
      const doc = await col.findOne(
        { phone: session.phone },
        { projection: { passwordHash: 0 } }
      );
      if (doc) initialRegistration = toRegistrationDTO(doc);
    } catch (err) {
      console.error("[RegisterPage] Failed to load registration:", err);
    }
  }

  return (
    <>
      <Navbar mode="subpage" />
      <main id="main" className="relative flex-1 studio-graph-grid">
        <RegisterPortal
          initialRegistration={initialRegistration}
          dbConfigured={dbConfigured}
        />
      </main>
      <Footer />
    </>
  );
}

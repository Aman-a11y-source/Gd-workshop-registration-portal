import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AdminDashboard } from "@/components/admin-dashboard";
import { getAdminSession, isSuperuserConfigured } from "@/lib/session";
import { isMongoConfigured } from "@/lib/mongodb";

export const metadata: Metadata = {
  title: "Admin | MNTC GD & UI/UX Workshop Portal",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  return (
    <>
      <Navbar mode="subpage" />
      <main id="main" className="flex-1 studio-dot-grid">
        <AdminDashboard
          initialAuthenticated={Boolean(session)}
          superuserConfigured={isSuperuserConfigured()}
          dbConfigured={isMongoConfigured()}
        />
      </main>
      <Footer />
    </>
  );
}

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LandingSections } from "@/components/landing-sections";

export default function HomePage() {
  return (
    <>
      <Navbar mode="home" />
      <LandingSections />
      <Footer />
    </>
  );
}

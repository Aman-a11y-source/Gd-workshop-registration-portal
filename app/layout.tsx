import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { SITE } from "@/lib/constants";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.workshopTitle} | ${SITE.clubShort} ${SITE.institute}`,
  description:
    "Create posters, logos, editorial spreads and mobile UI screens from scratch. Hands-on Graphic Design & UI/UX Workshop by Maths N Tech Club (MNTC), NIT Durgapur.",
  applicationName: "MNTC GD Workshop Portal",
  keywords: [
    "MNTC",
    "NIT Durgapur",
    "Graphic Design Workshop",
    "UI/UX Workshop",
    "Photoshop",
    "Illustrator",
    "InDesign",
    "Figma",
    "Maths N Tech Club",
  ],
  openGraph: {
    title: `${SITE.workshopTitle} | MNTC NIT Durgapur`,
    description:
      "Two-day hands-on design studio covering Photoshop, Illustrator, InDesign, and Figma. Free registration.",
    siteName: "Maths N Tech Club, NIT Durgapur",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.workshopTitle} | MNTC NIT Durgapur`,
    description:
      "Create posters, logos, layouts, and app screens from scratch. Hands-on and beginner-friendly.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f3e8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh bg-[#f7f3e8] font-sans text-[#111115] antialiased flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:border-2 focus:border-[#111115] focus:bg-[#38e57c] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#111115] focus:shadow-[3px_3px_0_#111115]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

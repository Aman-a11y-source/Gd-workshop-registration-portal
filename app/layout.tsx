import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { SITE } from "@/lib/constants";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.workshopTitle} | ${SITE.clubShort} ${SITE.institute}`,
  description:
    "Register for the hands-on Graphic Design & UI/UX Workshop by Maths N Tech Club (MNTC), NIT Durgapur. Learn Photoshop, Illustrator, InDesign, and Figma from scratch.",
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
      "Create posters, logos, layouts, and app screens from scratch. Hands-on and beginner-friendly. Free registration with phone login.",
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
  themeColor: "#08070d",
  colorScheme: "dark",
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
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-dvh bg-[#08070d] font-sans text-[#f4f4f7] antialiased flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#00ffdf] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08070d]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieNotice } from "@/components/CookieNotice";
import { STUDIO_INFO } from "@/data/studio";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${STUDIO_INFO.name} — Ad-Free Mobile Puzzle Studio`,
    template: `%s | ${STUDIO_INFO.name}`,
  },
  description: STUDIO_INFO.description,
  keywords: [
    "Octopus Games",
    "Octa Color : Sort Puzzle",
    "ad-free mobile puzzle game",
    "water sort puzzle",
    "16+ puzzle game",
    "independent mobile game studio",
  ],
  openGraph: {
    title: `${STUDIO_INFO.name} — Crafted for Focus`,
    description: STUDIO_INFO.description,
    type: "website",
    siteName: STUDIO_INFO.name,
  },
  verification: {
    google: "XYVC_6Mle0pNbl2zu11s9c3rKHKev0p_1gghlT7HyO0",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#06090d] text-[#f2f7fa] selection:bg-cyan-400/25 selection:text-cyan-100">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieNotice />
      </body>
    </html>
  );
}

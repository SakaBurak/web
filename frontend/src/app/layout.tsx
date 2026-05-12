import type { Metadata, Viewport } from "next";
import { Inter, Orbitron } from "next/font/google";

import "./globals.css";

const fontSans = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const fontDisplay = Orbitron({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kalesec.com"),
  title: {
    default: "KALE Security",
    template: "%s · KALE Security",
  },
  description:
    "Blockchain, AI ve savunma sanayi odaklı uçtan uca siber güvenlik çözümleri.",
  applicationName: "KALE Security",
  generator: "Next.js",
  authors: [{ name: "KALE Security" }],
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${fontSans.variable} ${fontDisplay.variable}`}>
      <body className="bg-black text-silver-100 antialiased">{children}</body>
    </html>
  );
}

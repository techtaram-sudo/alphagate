import type { Metadata } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";

import "@/styles/globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://alphagate.in",
  ),
  title: {
    template: "%s | AlphaGate",
    default:
      "AlphaGate - Blockchain Development, Web3 Marketing & AI Solutions",
  },
  description:
    "Full-stack blockchain development, Web3 marketing, SEO, AI/ML, and digital services. 50+ projects delivered from India and USA.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${sourceSans.variable}`}>
        {children}
      </body>
    </html>
  );
}

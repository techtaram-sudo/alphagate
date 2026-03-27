import type { Metadata } from "next";

import { Footer } from "@/components/public/layout/Footer";
import { Navbar } from "@/components/public/layout/Navbar";
import { Analytics } from "@/components/shared/Analytics";
import { JsonLd } from "@/components/shared/JsonLd";
import { organizationSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://alphagate.in"),
  title: {
    template: "%s | AlphaGate",
    default: "AlphaGate - Blockchain Development, Web3 Marketing & AI Solutions",
  },
  description:
    "Full-stack blockchain development, Web3 marketing, SEO, AI/ML, and digital services. 50+ projects delivered from India and USA.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AlphaGate",
    images: [{ url: "/images/og-default.svg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", site: "@AlphaGateIn" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  alternates: {
    types: { "application/rss+xml": "https://alphagate.in/blog/feed.xml" },
  },
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="AlphaGate Blog"
          href="/blog/feed.xml"
        />
      </head>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <JsonLd data={organizationSchema()} />
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <Analytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
    </>
  );
}

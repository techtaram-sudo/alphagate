import Link from "next/link";

import { Button } from "@/components/public/ui/Button";
import { navLinks, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[var(--color-neutral-950)] text-white">
      <div className="container-shell py-16">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="max-w-xl">
            <p className="section-label text-[var(--color-accent-400)]">AlphaGate</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em]">
              Build, launch, and scale with one execution partner.
            </h2>
            <p className="mt-4 text-base leading-7 text-white/72">
              We help teams ship blockchain products, growth systems, SEO foundations, AI workflows, and product-ready digital experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary" size="lg">
                Start a Project
              </Button>
              <Button href="/services" variant="outline" size="lg" className="border-white/15 bg-transparent text-white hover:bg-white/10">
                Explore Services
              </Button>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/55">
                Navigate
              </p>
              <div className="mt-5 space-y-3">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block text-sm text-white/72 transition hover:text-white">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/55">
                Contact
              </p>
              <div className="mt-5 space-y-3 text-sm text-white/72">
                <p>{siteConfig.email}</p>
                <p>{siteConfig.phone}</p>
                {siteConfig.offices.map((office) => (
                  <div key={office.label} className="space-y-1">
                    <p className="font-semibold text-white">{office.label}</p>
                    <p>{office.city}</p>
                    <p>{office.address}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AlphaGate. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </Link>
            <Link href={siteConfig.social.twitter} target="_blank" rel="noreferrer">
              Twitter
            </Link>
            <Link href={siteConfig.social.github} target="_blank" rel="noreferrer">
              GitHub
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

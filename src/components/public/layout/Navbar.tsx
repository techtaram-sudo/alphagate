"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { MobileMenu } from "@/components/public/layout/MobileMenu";
import { Button } from "@/components/public/ui/Button";
import { navLinks, serviceNavigation } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [isSolid, setIsSolid] = useState(pathname !== "/");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      setIsSolid(true);
      return;
    }

    const handleScroll = () => setIsSolid(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  function openMega() {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => setMegaOpen(true), 150);
  }

  function closeMega() {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    setMegaOpen(false);
  }

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isSolid
            ? "border-b border-[var(--color-neutral-200)] bg-white/95 backdrop-blur-md shadow-nav"
            : "bg-transparent",
        )}
      >
        <div className="container-shell flex h-20 items-center justify-between gap-6">
          <Link href="/" className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--color-neutral-950)]">
            AlphaGate
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                >
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-neutral-700)] transition hover:text-[var(--color-primary-600)]"
                  >
                    {link.label}
                    <ChevronDown className="h-4 w-4" />
                  </button>

                  <AnimatePresence>
                    {megaOpen ? (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full mt-6 w-[760px] -translate-x-1/2 rounded-[28px] border border-[var(--color-neutral-200)] bg-white p-6 shadow-card-hover"
                      >
                        <div className="mb-5">
                          <p className="section-label text-[var(--color-primary-600)]">
                            Service Lines
                          </p>
                          <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--color-neutral-600)]">
                            Strategy, build, launch, and growth systems across blockchain, AI, and digital execution.
                          </p>
                        </div>
                        <div className="grid gap-3 md:grid-cols-2">
                          {serviceNavigation.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="group rounded-[22px] border border-transparent px-4 py-4 transition hover:border-[var(--color-primary-100)] hover:bg-[var(--color-primary-50)]"
                            >
                              <div className="flex gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)] transition-colors group-hover:bg-[var(--color-primary-600)] group-hover:text-white">
                                  <child.icon className="h-5 w-5" />
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-[var(--color-neutral-950)]">
                                    {child.label}
                                  </p>
                                  <p className="mt-1 text-sm leading-6 text-[var(--color-neutral-600)]">
                                    {child.description}
                                  </p>
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm font-semibold text-[var(--color-neutral-700)] transition hover:text-[var(--color-primary-600)]"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden lg:block">
            <Button href="/contact" size="sm">
              Get Free Quote
            </Button>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-neutral-200)] bg-white lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5 text-[var(--color-neutral-900)]" />
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

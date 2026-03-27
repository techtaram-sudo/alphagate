"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";

import { Button } from "@/components/public/ui/Button";
import { navLinks, serviceNavigation } from "@/lib/site";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-[rgba(2,6,23,0.92)] backdrop-blur-xl lg:hidden"
        >
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-screen flex-col px-6 py-6 text-white"
          >
            <div className="flex items-center justify-between">
              <Link href="/" className="font-display text-2xl font-semibold" onClick={onClose}>
                AlphaGate
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-10 space-y-8">
              {navLinks.map((link) => (
                <div key={link.label} className="space-y-4">
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="font-display text-3xl font-semibold tracking-[-0.03em]"
                  >
                    {link.label}
                  </Link>
                  {link.children ? (
                    <div className="grid gap-3 rounded-[28px] border border-white/10 bg-white/5 p-4">
                      {serviceNavigation.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={onClose}
                          className="flex items-center justify-between gap-4 rounded-2xl px-3 py-3 transition hover:bg-white/5"
                        >
                          <div>
                            <p className="text-sm font-semibold">{service.label}</p>
                            <p className="mt-1 text-sm text-white/65">{service.description}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0" />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </nav>

            <div className="mt-auto pt-10">
              <Button href="/contact" size="lg" fullWidth onClick={onClose}>
                Get Free Quote
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

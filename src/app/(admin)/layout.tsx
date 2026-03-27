import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/app/(admin)/admin.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: {
    template: "%s | AlphaGate Control",
    default: "AlphaGate Control",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div
      data-admin="true"
      className="dark min-h-screen bg-[var(--admin-bg)] text-[var(--admin-text)]"
    >
      {children}
      <Toaster />
    </div>
  );
}

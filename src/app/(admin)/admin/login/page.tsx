import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/admin/forms/LoginForm";
import { auth } from "@/lib/auth";

type LoginPageProps = {
  searchParams?: Promise<{ callbackUrl?: string }>;
};

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const session = await auth();
  if (session?.user) {
    redirect("/admin");
  }

  const params = searchParams ? await searchParams : undefined;
  const callbackUrl = params?.callbackUrl || "/admin";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--admin-bg)] p-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-16 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-12 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="admin-grid absolute inset-0 opacity-50" />
      </div>

      <div className="relative w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#22d3ee_0%,#1a44f5_100%)] font-display text-xl font-bold text-white shadow-xl shadow-black/25">
            AG
          </div>
          <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
            AlphaGate Control
          </h1>
          <p className="mt-2 text-sm text-[var(--admin-text-secondary)]">
            Sign in to manage content, media, settings, and users.
          </p>
        </div>

        <div className="admin-panel rounded-[32px] p-8">
          <LoginForm callbackUrl={callbackUrl} />
        </div>

        <p className="mt-6 text-center text-xs text-[var(--admin-text-muted)]">
          <Link href="/" className="transition-colors hover:text-[var(--admin-text)]">
            Back to website
          </Link>
        </p>
      </div>
    </main>
  );
}

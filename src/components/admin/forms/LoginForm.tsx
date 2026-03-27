"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type LoginValues = {
  email: string;
  password: string;
};

export function LoginForm({ callbackUrl = "/admin" }: { callbackUrl?: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const form = useForm<LoginValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    setError(null);

    startTransition(async () => {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
        redirectTo: callbackUrl,
      });

      if (!result?.ok || result.error) {
        setError("Invalid email or password.");
        return;
      }

      router.push(result.url || callbackUrl);
      router.refresh();
    });
  });

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="email" className="text-xs text-[var(--admin-text-secondary)]">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="admin@alphagate.in"
          className="h-11 border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
          {...form.register("email", { required: true })}
        />
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="password"
          className="text-xs text-[var(--admin-text-secondary)]"
        >
          Password
        </Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          className="h-11 border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
          {...form.register("password", { required: true })}
        />
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-400/20 bg-red-500/10 px-3 py-2 text-sm text-red-200">
          {error}
        </div>
      ) : null}

      <Button
        type="submit"
        disabled={isPending}
        className="h-11 w-full bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}

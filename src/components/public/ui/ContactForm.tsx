"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/public/ui/Button";
import { contactSchema, type ContactInput } from "@/lib/validations/contact";

const serviceOptions = [
  "Blockchain Development",
  "Web3 Marketing",
  "SEO Services",
  "Digital Marketing",
  "Web Development",
  "Mobile App Development",
  "AI & ML Development",
  "Whitepaper Writing",
];

const budgetOptions: Array<{ value: ContactInput["budget"]; label: string }> = [
  { value: "under_5k", label: "Under $5k" },
  { value: "5k_15k", label: "$5k - $15k" },
  { value: "15k_50k", label: "$15k - $50k" },
  { value: "above_50k", label: "$50k+" },
  { value: "not_sure", label: "Not sure yet" },
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(values: ContactInput) {
    setErrorMessage("");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const payload = (await response.json()) as { success: boolean; error?: string };

    if (!payload.success) {
      setErrorMessage(payload.error || "Unable to send your inquiry.");
      return;
    }

    setSubmitted(true);
    reset();
  }

  if (submitted) {
    return (
      <div className="rounded-[28px] bg-[var(--color-neutral-950)] p-8 text-white">
        <p className="section-label text-[var(--color-accent-400)]">Inquiry Sent</p>
        <h3 className="mt-4 font-display text-3xl font-semibold">
          Your request is in the queue.
        </h3>
        <p className="mt-4 max-w-xl text-[var(--color-neutral-300)]">
          We will review the details and respond with a clear next step, usually within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input {...register("name")} className={fieldClasses} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input {...register("email")} className={fieldClasses} type="email" />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input {...register("phone")} className={fieldClasses} />
        </Field>
        <Field label="Company" error={errors.company?.message}>
          <input {...register("company")} className={fieldClasses} />
        </Field>
        <Field label="Service" error={errors.service?.message}>
          <select {...register("service")} className={fieldClasses}>
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Budget" error={errors.budget?.message}>
          <select {...register("budget")} className={fieldClasses}>
            <option value="">Select a budget</option>
            {budgetOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Project Brief" error={errors.message?.message}>
        <textarea {...register("message")} className={`${fieldClasses} min-h-36 resize-y`} />
      </Field>
      {errorMessage ? <p className="text-sm text-[var(--color-error)]">{errorMessage}</p> : null}
      <Button type="submit" size="lg" loading={isSubmitting} iconRight={Send}>
        Get Free Consultation
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-[var(--color-neutral-800)]">{label}</span>
      {children}
      {error ? <span className="text-sm text-[var(--color-error)]">{error}</span> : null}
    </label>
  );
}

const fieldClasses =
  "w-full rounded-2xl border border-[var(--color-neutral-200)] bg-white px-4 py-3 text-[var(--color-neutral-900)] outline-none transition focus:border-[var(--color-primary-400)] focus:ring-4 focus:ring-[rgba(51,102,255,0.12)]";

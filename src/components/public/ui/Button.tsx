import Link from "next/link";
import { Loader2, type LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "dark";
type ButtonSize = "sm" | "md" | "lg";

type PublicButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  fullWidth?: boolean;
  loading?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-primary-600)] text-white shadow-button hover:bg-[var(--color-primary-700)]",
  secondary:
    "bg-[var(--color-primary-50)] text-[var(--color-primary-700)] hover:bg-[var(--color-primary-100)]",
  outline:
    "border border-[var(--color-neutral-300)] bg-white text-[var(--color-neutral-900)] hover:border-[var(--color-primary-300)] hover:bg-[var(--color-primary-50)]",
  ghost:
    "bg-transparent text-[var(--color-neutral-900)] hover:bg-[var(--color-neutral-100)]",
  dark:
    "bg-[var(--color-neutral-950)] text-white shadow-button hover:bg-[var(--color-neutral-800)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-[52px] px-6 text-base",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  icon: Icon,
  iconRight: IconRight,
  fullWidth,
  loading,
  className,
  disabled,
  ...props
}: PublicButtonProps) {
  const content = (
    <>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : Icon ? <Icon className="h-4 w-4" /> : null}
      <span>{children}</span>
      {IconRight ? <IconRight className="h-4 w-4" /> : null}
    </>
  );

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300",
    sizeClasses[size],
    variantClasses[variant],
    fullWidth && "w-full",
    (disabled || loading) && "cursor-not-allowed opacity-60",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled || loading} {...props}>
      {content}
    </button>
  );
}

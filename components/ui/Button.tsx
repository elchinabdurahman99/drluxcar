import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export default function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer";

  const variants: Record<string, string> = {
    primary:
      "bg-[var(--color-gold)] text-white shadow-lg shadow-[var(--color-gold)]/25 hover:bg-[var(--color-gold-dark)] hover:shadow-xl hover:-translate-y-0.5",
    secondary:
      "border-2 border-[var(--color-gold)] text-[var(--color-gold-dark)] hover:bg-[var(--color-gold)] hover:text-white hover:-translate-y-0.5",
    ghost:
      "border-2 border-white/40 text-white hover:bg-white hover:text-[var(--color-ink)] hover:-translate-y-0.5",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

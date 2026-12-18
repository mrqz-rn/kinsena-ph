import type { ReactNode } from "react";

const base =
  "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] px-5 text-[15px] font-medium transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

export function PrimaryButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`${base} bg-accent text-accent-ink shadow-[0_2px_8px_-2px_oklch(0.45_0.11_165/0.35)] hover:bg-accent-strong hover:shadow-[0_12px_26px_-10px_oklch(0.45_0.11_165/0.65)] ${className}`}
    >
      {children}
    </a>
  );
}

export function SecondaryButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`${base} border border-line-strong bg-surface text-ink hover:border-ink-faint hover:bg-sunken hover:shadow-[0_8px_20px_-12px_oklch(0.22_0.012_260/0.22)] ${className}`}
    >
      {children}
    </a>
  );
}

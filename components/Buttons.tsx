import type { ReactNode } from "react";

const base =
  "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] px-5 text-[15px] font-medium transition-[background-color,border-color,transform] duration-200 active:translate-y-px";

export function PrimaryButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={`${base} bg-accent text-accent-ink hover:bg-accent-strong ${className}`}>
      {children}
    </a>
  );
}

export function SecondaryButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={`${base} border border-line-strong bg-surface text-ink hover:border-ink-faint hover:bg-sunken ${className}`}>
      {children}
    </a>
  );
}

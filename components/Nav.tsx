"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { demoHref } from "@/lib/site";
import { PrimaryButton } from "./Buttons";
import { ScrollProgress } from "./ScrollProgress";

const links = [
  { id: "how", label: "How it works" },
  { id: "features", label: "Features" },
  { id: "payslips", label: "Payslips" },
  { id: "government", label: "Government" },
  { id: "security", label: "Security" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

/** Which section is under the middle of the screen, so the nav can show where the reader is. */
function useCurrentSection() {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [...links.map((l) => l.id), "top", "demo"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return current;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const current = useCurrentSection();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
      >
        Skip to content
      </a>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8" aria-label="Main">
        <Link href="/#top" className="flex items-center gap-2.5" aria-label="Kinsena home">
          <Image src="/brand/kinsena-mark-512.png" alt="" width={32} height={32} className="rounded-[8px]" />
          <span className="text-[19px] font-semibold tracking-tight text-navy">Kinsena</span>
        </Link>
        <ul className="hidden items-center gap-1 text-[14.5px] lg:flex">
          {links.map((l) => {
            const here = current === l.id;
            return (
              <li key={l.id}>
                <Link
                  href={`/#${l.id}`}
                  aria-current={here ? "location" : undefined}
                  className={`relative block rounded-full px-3.5 py-1.5 transition-colors duration-200 ${here ? "font-medium text-accent-strong" : "text-ink-soft hover:text-ink"}`}
                >
                  {here && (
                    <motion.span
                      layoutId="nav-current"
                      className="absolute inset-0 rounded-full bg-accent-soft ring-1 ring-inset ring-accent/20"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="hidden lg:block">
          <PrimaryButton href={demoHref} className="h-10 px-4 text-[14.5px]">Book a demo</PrimaryButton>
        </div>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-[var(--radius-control)] text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </nav>
      <ScrollProgress />
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden border-t border-line bg-surface lg:hidden"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-5 pb-5 pt-2">
              <ul className="flex flex-col text-[16px]">
                {links.map((l) => (
                  <li key={l.id}>
                    <Link href={`/#${l.id}`} className={`block py-3 ${current === l.id ? "font-medium text-accent-strong" : "text-ink"}`} onClick={() => setOpen(false)}>{l.label}</Link>
                  </li>
                ))}
              </ul>
              <PrimaryButton href={demoHref} className="mt-2 w-full">Book a demo</PrimaryButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

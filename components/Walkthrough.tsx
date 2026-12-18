"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { screens } from "@/lib/screens";
import { SectionHeader } from "./SectionHeader";

type Step = {
  number: string;
  title: string;
  body: string;
  screen: StaticImageData;
  screenName: string;
  alt: string;
  contain?: boolean;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Upload biometrics",
    body: "Drop the device export. Every punch lands in one log matched by biometric ID, and re-uploads skip duplicates.",
    screen: screens.attendance,
    screenName: "Attendance upload",
    alt: "Attendance logs matched to employees by biometric ID",
  },
  {
    number: "02",
    title: "Review time",
    body: "Daily time records with lates, undertime and night differential, plus overtime, leave, offsets and official business.",
    screen: screens.timekeeping,
    screenName: "Employee timekeeping",
    alt: "Daily time record for a night-shift employee",
  },
  {
    number: "03",
    title: "Post timekeeping",
    body: "Lock the cutoff so nobody edits hours under a running payroll. The pipeline shows where every pay period stands.",
    screen: screens.pipeline,
    screenName: "Pipeline monitor",
    alt: "Pipeline monitor with timekeeping, manhour and payroll posted for every November pay period",
  },
  {
    number: "04",
    title: "Run payroll",
    body: "Payroll computes in batches. Check the journal against the last cutoff, hold a salary with a reason, then approve and post.",
    screen: screens.journal,
    screenName: "Payroll journal",
    alt: "Payroll journal by department with a comparison to the previous period",
  },
  {
    number: "05",
    title: "Print & comply",
    body: "Each payslip shows hours, deductions, year to date figures and loan balances. Government reports read the same posted numbers.",
    screen: screens.payslip,
    screenName: "Payslip",
    alt: "A printed Kinsena payslip",
    contain: true,
  },
];

export function Walkthrough() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section id="how" className="border-y border-line bg-surface py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          label="How it works"
          title="From biometric logs to payslips in five steps."
          description="Five steps, in the order your team already works. Pick any step to inspect the screen."
        />

        {/* Numbered step cards with an animated connecting progress rail on desktop. */}
        <div className="relative mt-14">
          <div aria-hidden className="pointer-events-none absolute left-10 right-10 top-12 hidden h-[2px] overflow-hidden rounded-full bg-line lg:block">
            <motion.div
              className="h-full w-full origin-left bg-accent"
              initial={false}
              animate={{ scaleX: active / (steps.length - 1) }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }}
            />
          </div>
          <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, i) => {
              const isActive = active === i;
              return (
                <motion.li
                  key={step.number}
                  className="flex"
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    whileTap={reduce ? undefined : { scale: 0.985 }}
                    className={`group relative flex w-full flex-col overflow-hidden rounded-[var(--radius-panel)] border bg-surface p-6 text-left will-change-transform transition-[border-color,box-shadow,transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "border-accent shadow-[0_18px_40px_-20px_oklch(0.35_0.08_170/0.35)]"
                        : "border-line shadow-[0_1px_3px_oklch(0.22_0.012_260/0.04)] hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_18px_36px_-18px_oklch(0.22_0.012_260/0.16)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="walkthrough-active-bar"
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-[3px] bg-accent"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span
                      className={`inline-grid size-10 place-items-center rounded-[10px] font-mono text-[13.5px] font-semibold transition-[background-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                        isActive
                          ? "bg-accent text-accent-ink shadow-[0_6px_16px_-6px_oklch(0.45_0.1_165/0.6)]"
                          : "bg-navy text-white group-hover:bg-accent"
                      }`}
                    >
                      {step.number}
                    </span>
                    <h3 className="mt-5 text-[16.5px] font-semibold tracking-tight text-ink">{step.title}</h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-ink-soft">{step.body}</p>
                  </motion.button>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Live app screen preview tied to the selected step. */}
        <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface shadow-[0_32px_90px_-48px_oklch(0.35_0.06_200/0.45)]">
          <div className="flex h-11 items-center justify-between border-b border-line bg-canvas px-4">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.p
                key={active}
                className="text-[13px] font-medium text-ink-soft"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {steps[active].number} · {steps[active].screenName}
              </motion.p>
            </AnimatePresence>
            <div className="flex items-center gap-1.5" aria-hidden>
              {steps.map((s, i) => (
                <span
                  key={s.number}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active === i ? "w-5 bg-accent" : "w-1.5 bg-line-strong"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="relative aspect-[2320/1800]">
            {steps.map((s, i) => (
              <motion.div
                key={s.number}
                className={`absolute inset-0 ${s.contain ? "grid place-items-center bg-white p-6 md:p-8" : ""}`}
                initial={false}
                animate={{ opacity: active === i ? 1 : 0, scale: active === i || reduce ? 1 : 1.02 }}
                transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden={active !== i}
              >
                <Image
                  src={s.screen}
                  alt={s.alt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className={s.contain ? "h-auto max-h-full w-full object-contain" : "h-full w-full object-cover object-left-top"}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { Stagger, StaggerItem } from "./Reveal";

/** Product facts, not marketing claims: each number reflects how Kinsena works today. */
const facts: { value: number; suffix?: string; label: string }[] = [
  { value: 4, label: "Philippine agencies covered: BIR, SSS, PhilHealth and Pag-IBIG" },
  { value: 5, label: "steps from biometric file upload to printed payslips" },
  { value: 16, label: "built-in workflows from daily time records to BIR Form 2316" },
  { value: 256, suffix: "-bit", label: "AES-256-GCM payload encryption with Google Authenticator 2FA" },
];

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const count = useMotionValue(reduce ? to : 0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(count, to, { duration: 1.2, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, reduce, count, to]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export function Stats() {
  return (
    <section aria-label="Kinsena in numbers" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
      <Stagger stagger={0.06} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <StaggerItem key={f.label} className="h-full">
            <dl className="flex h-full flex-col justify-between rounded-[var(--radius-panel)] border border-line bg-surface p-6 shadow-[0_2px_10px_-4px_oklch(0.22_0.012_260/0.05)] will-change-transform transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_16px_34px_-18px_oklch(0.35_0.06_170/0.26)]">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <p className="font-mono text-4xl font-semibold tracking-tight text-navy tabular-nums md:text-[2.75rem]">
                  <span className="sr-only">
                    {f.value}
                    {f.suffix ?? ""}
                  </span>
                  <span aria-hidden="true">
                    <Counter to={f.value} />
                    {f.suffix && <span className="text-2xl font-medium text-accent-strong md:text-3xl">{f.suffix}</span>}
                  </span>
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{f.label}</p>
              </dd>
            </dl>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

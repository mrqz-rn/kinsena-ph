"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";

/** Product facts, not marketing claims: each number is how the app works today. */
const facts = [
  { value: 30, label: "money columns in every payroll journal" },
  { value: 100, label: "employees per batch when payroll computes" },
  { value: 7, label: "steps to a complete employee profile" },
  { value: 2, label: "payslips to an A4 page, ready to cut" },
];

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const count = useMotionValue(reduce ? to : 0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(count, to, { duration: 1.4, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, reduce, count, to]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export function Stats() {
  return (
    <section aria-label="Kinsena in numbers" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="border-l-2 border-accent/70 pl-5">
            <dt className="sr-only">{f.label}</dt>
            <dd>
              <p className="font-mono text-5xl font-medium tracking-tight text-ink tabular-nums md:text-6xl">
                <span className="sr-only">{f.value}</span>
                <span aria-hidden="true">
                  <Counter to={f.value} />
                </span>
              </p>
              <p className="mt-3 max-w-[22ch] text-[15px] leading-snug text-ink-soft">{f.label}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

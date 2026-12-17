"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { screens } from "@/lib/screens";

/**
 * Each point lights up the matching part of a real payslip. Regions are percentages of the
 * screenshot (public/screens/payslip.png): left, top, width, height.
 */
const points = [
  { title: "Earnings with the hours behind them", body: "Basic pay, overtime and allowances, each with its units.", box: [2.2, 26.5, 48, 46] },
  { title: "Every deduction on one side", body: "Absences and lates first, then SSS, PhilHealth, Pag-IBIG, tax and loans.", box: [49.8, 26.5, 48, 46] },
  { title: "Net pay that adds up", body: "Gross pay minus total deductions, with nothing hidden in between.", box: [64.5, 72.5, 33.5, 6.5] },
  { title: "Year to date", body: "Taxable pay, withholding tax and each contribution so far this year.", box: [1.8, 78, 47.5, 19.5] },
  { title: "Loan balances", body: "What is left on each loan after this payroll, counter payments included.", box: [50, 81, 48, 9] },
];

const AUTO_MS = 4000;

export function PayslipExplorer() {
  const [active, setActive] = useState(0);
  // Walks through the parts on its own while on screen, until the reader takes over.
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.5 });
  const playing = auto && inView && !reduce;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % points.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [playing, active]);
  const choose = (i: number) => { setAuto(false); setActive(i); };
  const [left, top, width, height] = points[active].box;

  return (
    <section id="payslips" ref={section} className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-28 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl md:leading-[1.05]">Payslips employees can actually read.</h2>
          <p className="mt-5 max-w-[44ch] text-[16.5px] leading-relaxed text-ink-soft">Pick a part of the slip to see where it sits on the page. Two slips print to an A4 page, grouped by department.</p>
          <ul className="mt-8 space-y-1.5">
            {points.map((p, i) => (
              <li key={p.title}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  onMouseEnter={() => choose(i)}
                  onFocus={() => choose(i)}
                  aria-pressed={active === i}
                  className={`relative w-full overflow-hidden rounded-[var(--radius-control)] border px-4 py-3 text-left transition-colors ${active === i ? "border-accent/50 bg-accent-soft" : "border-transparent hover:bg-sunken"}`}
                >
                  <span className="block text-[15.5px] font-medium text-ink">{p.title}</span>
                  <span className={`block overflow-hidden text-[14.5px] leading-snug text-ink-soft transition-[max-height,opacity,margin] duration-300 ${active === i ? "mt-1 max-h-20 opacity-100" : "max-h-0 opacity-0"}`}>{p.body}</span>
                  {/* Time until the next part, only while it is playing on its own. */}
                  {playing && active === i && (
                    <motion.span
                      key={`timer-${i}`}
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-8">
          <div className="relative overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white p-3 shadow-[0_40px_100px_-50px_oklch(0.35_0.06_200/0.5)] md:p-5">
            <div className="relative">
              <Image src={screens.payslip} alt="A Kinsena payslip with earnings, deductions, net pay, year to date totals and a loan balance" placeholder="blur" sizes="(min-width: 1024px) 800px, 100vw" className="h-auto w-full" />
              {/* Spotlight: dims the rest of the slip and outlines the chosen part. */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute rounded-[6px] border-2 border-accent"
                initial={false}
                animate={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 26 }}
                style={{ boxShadow: "0 0 0 9999px oklch(0.25 0.02 250 / 0.14)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

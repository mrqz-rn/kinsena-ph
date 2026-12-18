"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "@phosphor-icons/react";
import { screens } from "@/lib/screens";
import { SectionHeader } from "./SectionHeader";

type Tab = { id: string; label: string; title: string; body: string; points: string[]; screen: StaticImageData; screenName: string; alt: string };

const tabs: Tab[] = [
  {
    id: "workforce", label: "Workforce", title: "Your workforce at a glance",
    body: "The dashboard opens on who is on the books today, then shows how headcount has moved. Filter it by company in one click.",
    points: ["Active employees, new hires, turnover and average tenure", "Headcount growth, hires and separations by year", "Headcount by department, workforce mix, length of service and age"],
    screen: screens.workforce, screenName: "Dashboard, workforce trends", alt: "Workforce charts: headcount growth, hires and separations, headcount by department and workforce mix",
  },
  {
    id: "time", label: "Timekeeping", title: "Time records you can check line by line",
    body: "Hours come straight from the logs and the shift. Edit a day by hand and it is marked, so reviewers see what changed.",
    points: ["Shift templates, mass shift assignment and schedule changes", "Overtime with suggested hours, undertime and offsets that expire", "Leave with SL and VL policies and a yearly reconciliation"],
    screen: screens.timekeeping, screenName: "Employee timekeeping", alt: "Employee timekeeping with a daily time record",
  },
  {
    id: "special", label: "Special runs", title: "SDSA, 13th month and last pay",
    body: "Deductions and one-off pay that usually live in spreadsheets run through the same posted numbers as regular payroll.",
    points: ["Loans, cash advances and allowances deducted on schedule", "13th month with adjustments and unused leave turned into pay", "Last pay that settles loan balances, with a final pay slip"],
    screen: screens.thirteenth, screenName: "13th month pay", alt: "13th month pay computed and posted for a company",
  },
  {
    id: "reports", label: "Reports", title: "A journal that explains itself",
    body: "Every payroll report is built from posted payroll, so totals agree from the journal to the payslip.",
    points: ["Thirty money columns with department and section subtotals", "Comparison with the previous cutoff and held salaries apart", "Excel export, payroll list builder and reconciliation"],
    screen: screens.journal, screenName: "Payroll journal", alt: "Payroll journal with subtotals and a comparison to the previous period",
  },
  {
    id: "people", label: "Employees", title: "Employee records with an approval step",
    body: "One profile holds assignment, pay and statutory numbers. Salary changes and new benefits wait for approval before payroll uses them.",
    points: ["A six-step wizard with automatic employee numbers", "Salary and position history through personnel action memos", "Allowances, HMO, life insurance and statutory IDs in one place"],
    screen: screens.employee, screenName: "Employee profile", alt: "An employee profile with assignment, compensation and statutory registrations",
  },
  {
    id: "access", label: "Access & 2FA", title: "Role-based access, backed by 2FA",
    body: "Administrator, HR and Timekeeper come ready. Build your own roles module by module, protect sign-ins with Google Authenticator, and encrypt every request and response.",
    points: ["Google Authenticator TOTP 2FA with single-use recovery codes", "Forced password change after admin resets and session revocation", "Changes that would lock everyone out are refused, and actions go to an activity log"],
    screen: screens.roles, screenName: "Roles and access", alt: "Roles and access with the modules each role can use",
  },
];

export function FeatureTabs() {
  const [current, setCurrent] = useState(0);
  const reduce = useReducedMotion();
  const base = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = tabs[current];

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (current + dir + tabs.length) % tabs.length;
    setCurrent(next);
    buttons.current[next]?.focus();
  }

  return (
    <section id="features" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeader
        label="Inside the app"
        title="Everything a payroll officer touches, in one app."
        description="Pick an area to see the real screen and what it does."
      />

      <div className="mt-9 flex justify-center">
        <div role="tablist" aria-label="Features" onKeyDown={onKey} className="flex max-w-full snap-x gap-1 overflow-x-auto rounded-full border border-line bg-surface p-1 shadow-[0_1px_3px_oklch(0.22_0.012_260/0.04)] [scrollbar-width:none] md:inline-flex">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { buttons.current[i] = el; }}
              role="tab"
              id={`${base}-tab-${t.id}`}
              aria-selected={current === i}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={current === i ? 0 : -1}
              onClick={() => setCurrent(i)}
              className={`relative shrink-0 snap-start rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors md:px-5 ${current === i ? "text-accent-ink" : "text-ink-soft hover:text-ink"}`}
            >
              {current === i && (
                <motion.span layoutId="feature-tab" className="absolute inset-0 rounded-full bg-accent" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          {tabs.map((t, i) => {
            const active = current === i;
            return (
              <motion.div
                key={t.id}
                id={`${base}-panel-${t.id}`}
                role="tabpanel"
                aria-labelledby={`${base}-tab-${t.id}`}
                hidden={!active}
                initial={false}
                animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: reduce ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="text-2xl font-semibold tracking-tight">{t.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{t.body}</p>
                <ul className="mt-6 space-y-3">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-snug text-ink">
                      <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface shadow-[0_40px_100px_-50px_oklch(0.35_0.06_200/0.5)]">
          <p className="h-10 border-b border-line bg-canvas px-4 text-[13px] font-medium leading-10 text-ink-soft">{tab.screenName}</p>
          <div className="relative aspect-[2320/1800] overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.div
                key={tab.id}
                className="absolute inset-0"
                initial={reduce ? false : { opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image src={tab.screen} alt={tab.alt} placeholder="blur" sizes="(min-width: 1024px) 800px, 100vw" className="h-full w-full object-cover object-left-top" />
              </motion.div>
            </AnimatePresence>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

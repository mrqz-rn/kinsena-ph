"use client";

import { Check } from "@phosphor-icons/react";
import { useId, useState } from "react";
import { demoHref } from "@/lib/site";
import { PrimaryButton, SecondaryButton } from "./Buttons";

type Feature = { label: string; detail: string };

type Plan = {
  name: string;
  tagline: string;
  bestFor: string;
  /** Monthly base price in pesos; null for a custom quote. */
  base: number | null;
  /** Employees covered by the base price. */
  included: number | null;
  /** Price per employee above `included`. */
  perExtra: number | null;
  /** Most active employees the plan allows; null for unlimited. */
  max: number | null;
  extraLabel: string;
  customNote?: string;
  cta: string;
  plus?: string;
  features: Feature[];
};

const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "Core payroll and timekeeping",
    bestFor: "Small single-company teams",
    base: 2999,
    included: 25,
    perExtra: 75,
    max: 60,
    extraLabel: "₱75 per extra employee",
    cta: "Book a demo",
    features: [
      { label: "Employee records", detail: "7-step profile wizard, automatic employee numbers, masterlist, salary and statutory benefits." },
      { label: "Timekeeping", detail: "Biometric file upload, shifts, holiday and leave types, DTR, overtime, undertime, leave, offsets and manhours." },
      { label: "Regular payroll", detail: "Pay periods with a one-click year generator, payroll templates, editable BIR, SSS, PhilHealth and Pag-IBIG tables, batch computation, hold and release with reasons, approve and post." },
      { label: "Core reports", detail: "Payroll journal with Excel export, employee journal, department payslips, cash salary list and reconciliation." },
      { label: "Monthly government reports", detail: "Contribution summary, SSS, PhilHealth and Pag-IBIG reports, and BIR 1601-C." },
    ],
  },
  {
    name: "Growth",
    tagline: "Full payroll and special runs",
    bestFor: "Growing multi-shift and field teams",
    base: 5999,
    included: 100,
    perExtra: 60,
    max: 400,
    extraLabel: "₱60 per extra employee",
    cta: "Book a demo",
    plus: "Everything in Starter, plus",
    features: [
      { label: "SDSA", detail: "Loans, cash advances, recurring allowances, manual payments and payment history." },
      { label: "13th month pay", detail: "Adjustments, unused leave conversion, accrual tracking, prooflist, reconciliation and year-over-year comparison." },
      { label: "Last pay", detail: "Final pay computation, line edits, posting with a reference number and the final payslip." },
      { label: "Timekeeping automation", detail: "SL and VL policy templates, leave reconciliation and balances, mass shift assignment and policy copy." },
      { label: "Year-end compliance", detail: "SSS and Pag-IBIG loan remittances, individual remittance history, Alphalist schedules 1 and 2, batch BIR 2316 with signatures, and year-end closing." },
      { label: "HR and reporting tools", detail: "PAM and benefits approval queues, a list report builder, and custom roles with per-user overrides." },
    ],
  },
  {
    name: "Enterprise",
    tagline: "Multi-company and dedicated deployment",
    bestFor: "Multi-company groups and large headcounts",
    base: null,
    included: null,
    perExtra: null,
    max: null,
    extraLabel: "Volume-discounted, from ₱45 per employee",
    customNote: "Starts at ₱14,999 / mo",
    cta: "Talk to us",
    plus: "Everything in Growth, plus",
    features: [
      { label: "Multi-company scale", detail: "Unlimited companies, branches and staff users, with central pipeline monitoring." },
      { label: "Advanced controls", detail: "Permission-gated last pay undo and full activity log archiving." },
      { label: "Setup and migration", detail: "Assisted year-to-date carry-in, employee data migration, a dedicated database or hosting option, and team training." },
      { label: "Custom add-ons, scoped with you", detail: "Bank disbursement file formats, accounting or ERP GL exports, or your own payslip layout." },
    ],
  },
];

const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;

/** Monthly estimate for a headcount: base price, plus each employee above the included number. Null if the plan cannot cover it or is quoted. */
function estimate(plan: Plan, people: number): number | null {
  if (plan.base === null || plan.included === null || plan.perExtra === null) return null;
  if (plan.max !== null && people > plan.max) return null;
  return plan.base + Math.max(0, people - plan.included) * plan.perExtra;
}

/** The cheapest plan that covers the headcount; Enterprise once no listed plan does. */
function bestFit(people: number): string {
  const priced = plans
    .map((p) => ({ name: p.name, cost: estimate(p, people) }))
    .filter((p): p is { name: string; cost: number } => p.cost !== null)
    .sort((a, b) => a.cost - b.cost);
  return priced[0]?.name ?? "Enterprise";
}

const MAX_SLIDER = 500;

export function PricingPlans() {
  const [people, setPeople] = useState(80);
  const sliderId = useId();
  const fit = bestFit(people);
  const setFromInput = (v: string) => {
    const n = Math.round(Number(v));
    if (Number.isFinite(n)) setPeople(Math.min(Math.max(n, 1), 5000));
  };

  return (
    <div>
      {/* Headcount estimator */}
      <div className="flex flex-col gap-5 rounded-[var(--radius-panel)] bg-navy-soft p-6 md:flex-row md:items-center md:gap-10 md:p-8">
        <div className="md:w-[34%]">
          <label htmlFor={sliderId} className="text-[16px] font-semibold text-ink">
            How many employees are on your payroll?
          </label>
          <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">Move the slider to see what each plan would cost.</p>
        </div>
        <div className="flex flex-1 items-center gap-5">
          <input
            id={sliderId}
            type="range"
            min={1}
            max={MAX_SLIDER}
            value={Math.min(people, MAX_SLIDER)}
            onChange={(e) => setPeople(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-[var(--accent)]"
          />
          <div className="flex shrink-0 items-center gap-2">
            <input
              type="number"
              inputMode="numeric"
              min={1}
              value={people}
              onChange={(e) => setFromInput(e.target.value)}
              aria-label="Number of employees"
              className="h-11 w-24 rounded-[var(--radius-control)] border border-line-strong bg-surface px-3 text-right text-[17px] font-semibold tabular-nums text-ink transition-colors focus:border-accent"
            />
            <span className="text-[14.5px] text-ink-soft">employees</span>
          </div>
        </div>
      </div>

      {/* Plans: one panel, rows aligned across columns with subgrid. */}
      <div className="mt-5 overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface lg:grid lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_1fr]">
        {plans.map((p, i) => {
          const cost = estimate(p, people);
          const isFit = p.name === fit;
          const tooMany = p.max !== null && people > p.max;
          return (
            <article
              key={p.name}
              aria-label={`${p.name} plan`}
              className={`relative flex flex-col border-line px-7 pb-9 pt-8 transition-colors duration-300 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-0 md:px-8 ${
                i > 0 ? "border-t lg:border-l lg:border-t-0" : ""
              } ${isFit ? "bg-accent-soft/45" : ""}`}
            >
              {isFit && <span className="absolute inset-x-0 top-0 h-[3px] bg-accent" aria-hidden />}

              {/* Name and who it is for */}
              <header>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-semibold tracking-tight text-ink">{p.name}</h3>
                  <span
                    className={`text-[13px] font-semibold text-accent-strong transition-opacity duration-300 ${isFit ? "opacity-100" : "opacity-0"}`}
                    aria-hidden={!isFit}
                  >
                    Best fit for {people.toLocaleString("en-PH")}
                  </span>
                </div>
                <p className="mt-1 text-[14.5px] text-accent-strong">{p.tagline}</p>
                <p className="mt-3 text-[14.5px] leading-snug text-ink-soft">Best for {p.bestFor.toLowerCase()}</p>
              </header>

              {/* List price */}
              <div className="mt-7 border-t border-line pt-6">
                {p.base !== null ? (
                  <>
                    <p className="flex items-baseline gap-2">
                      <span className="text-[2.6rem] font-semibold leading-none tracking-tight text-navy tabular-nums">{peso(p.base)}</span>
                      <span className="text-[15px] text-ink-soft">/ mo</span>
                    </p>
                    <p className="mt-3 text-[14.5px] leading-snug text-ink-soft">
                      Includes {p.included} employees. {p.extraLabel}, up to {p.max} in all.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-[2.6rem] font-semibold leading-none tracking-tight text-navy">Custom</p>
                    <p className="mt-3 text-[14.5px] text-ink-soft">
                      {p.customNote}. {p.extraLabel}.
                    </p>
                  </>
                )}
              </div>

              {/* Estimate for the chosen headcount, and the call to action */}
              <div className="mt-6">
                <div className="rounded-[var(--radius-control)] border border-line bg-surface px-4 py-3" aria-live="polite">
                  <p className="text-[13px] text-ink-faint">For {people.toLocaleString("en-PH")} employees</p>
                  {cost !== null ? (
                    <p className="mt-0.5 text-[16.5px] font-semibold leading-6 tabular-nums text-ink">
                      About {peso(cost)} <span className="font-normal text-ink-soft">/ mo</span>
                    </p>
                  ) : tooMany ? (
                    <p className="mt-0.5 text-[16.5px] font-medium leading-6 text-ink-soft">Covers up to {p.max} employees</p>
                  ) : (
                    <p className="mt-0.5 text-[16.5px] font-semibold leading-6 text-ink">Quoted for your setup</p>
                  )}
                </div>
                {isFit ? (
                  <PrimaryButton href={demoHref} className="mt-4 w-full">{p.cta}</PrimaryButton>
                ) : (
                  <SecondaryButton href={demoHref} className="mt-4 w-full">{p.cta}</SecondaryButton>
                )}
              </div>

              {/* What the plan includes */}
              <div className="mt-8 border-t border-line pt-6">
                <p className="text-[13.5px] font-semibold text-ink">{p.plus ? `${p.plus}:` : "Includes:"}</p>
                <ul className="mt-4 space-y-4">
                  {p.features.map((f) => (
                    <li key={f.label} className="flex gap-3">
                      <Check size={15} weight="bold" className="mt-[3px] shrink-0 text-accent" aria-hidden />
                      <p className="text-[14.5px] leading-relaxed text-ink-soft">
                        <span className="font-medium text-ink">{f.label}.</span> {f.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-3 text-[13px] text-ink-faint">
        Estimates use the list prices above. Your quote confirms the final price.
      </p>
    </div>
  );
}

"use client";

import { ArrowRight, Check, Sparkle } from "@phosphor-icons/react";
import { useId, useState } from "react";
import { applyPromo, plans, promo, type Plan } from "@/lib/pricing";
import { demoHref } from "@/lib/site";
import { PrimaryButton, SecondaryButton } from "./Buttons";

const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;

/** Regular monthly estimate for a headcount. Null if the plan cannot cover it or is quoted. */
function regularEstimate(plan: Plan, people: number): number | null {
  if (plan.base === null || plan.included === null || plan.perExtra === null) return null;
  if (plan.max !== null && people > plan.max) return null;
  return plan.base + Math.max(0, people - plan.included) * plan.perExtra;
}

/** Monthly estimate using the displayed (discounted when promo is active) base and extra-seat rates. */
function estimate(plan: Plan, people: number): number | null {
  if (plan.base === null || plan.included === null || plan.perExtra === null) return null;
  if (plan.max !== null && people > plan.max) return null;
  return applyPromo(plan.base) + Math.max(0, people - plan.included) * applyPromo(plan.perExtra);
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
      {promo.active && (
        <div className="relative mb-6 overflow-hidden rounded-[var(--radius-panel)] bg-navy px-6 py-7 text-white md:px-9 md:py-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 size-[320px] rounded-full opacity-35 blur-3xl"
            style={{ background: "radial-gradient(closest-side, oklch(0.65 0.14 165), transparent)" }}
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
              <div className="inline-flex shrink-0 flex-col items-start justify-center rounded-[var(--radius-control)] border border-white/15 bg-white/10 px-4 py-3 sm:items-center">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-soft">Pioneer rate</span>
                <span className="mt-0.5 text-3xl font-semibold leading-none tracking-tight text-white tabular-nums">
                  {promo.percent}% OFF
                </span>
                <span className="mt-1 text-[12px] text-white/75">First 12 months</span>
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-accent-ink">
                  <Sparkle size={13} weight="fill" aria-hidden />
                  {promo.label}
                </span>
                <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-white md:text-2xl">
                  {promo.headline}
                </h3>
                <p className="mt-1.5 max-w-[58ch] text-[14.5px] leading-relaxed text-white/80">
                  {promo.summary}
                </p>
              </div>
            </div>
            <PrimaryButton href={demoHref} className="h-11 shrink-0 px-5 text-[15px]">
              {promo.cta}
              <ArrowRight size={16} weight="bold" aria-hidden />
            </PrimaryButton>
          </div>
        </div>
      )}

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
          const regCost = regularEstimate(p, people);
          const isFit = p.name === fit;
          const tooMany = p.max !== null && people > p.max;
          const displayBase = p.base !== null ? applyPromo(p.base) : null;
          const displayExtra = p.perExtra !== null ? applyPromo(p.perExtra) : null;
          const displayStart = p.startingPrice !== undefined ? applyPromo(p.startingPrice) : null;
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
                {p.base !== null && displayBase !== null ? (
                  <>
                    {promo.active && (
                      <div className="mb-2 flex items-center gap-2">
                        <span className="text-[14.5px] text-ink-faint line-through tabular-nums">{peso(p.base)} / mo</span>
                        <span className="rounded-full bg-accent px-2.5 py-0.5 text-[12px] font-semibold text-accent-ink">
                          Save {promo.percent}%
                        </span>
                      </div>
                    )}
                    <p className="flex items-baseline gap-2">
                      <span className="text-[2.6rem] font-semibold leading-none tracking-tight text-navy tabular-nums">{peso(displayBase)}</span>
                      <span className="text-[15px] text-ink-soft">/ mo</span>
                    </p>
                    <p className="mt-3 text-[14.5px] leading-snug text-ink-soft">
                      Includes {p.included} employees.{" "}
                      {promo.active && displayExtra !== null && p.perExtra !== null
                        ? `${peso(displayExtra)} per extra employee (reg. ${peso(p.perExtra)})`
                        : p.extraLabel}
                      , up to {p.max} in all.
                    </p>
                  </>
                ) : (
                  <>
                    {promo.active && p.startingPrice !== undefined && (
                      <div className="mb-2 flex items-center gap-2">
                        <span className="text-[14.5px] text-ink-faint line-through tabular-nums">Starts at {peso(p.startingPrice)} / mo</span>
                        <span className="rounded-full bg-accent px-2.5 py-0.5 text-[12px] font-semibold text-accent-ink">
                          Save {promo.percent}%
                        </span>
                      </div>
                    )}
                    <p className="text-[2.6rem] font-semibold leading-none tracking-tight text-navy">Custom</p>
                    <p className="mt-3 text-[14.5px] text-ink-soft">
                      {promo.active && displayStart !== null
                        ? `Starts at ${peso(displayStart)} / mo. ${p.promoExtraLabel ?? p.extraLabel}.`
                        : `${p.customNote}. ${p.extraLabel}.`}
                    </p>
                  </>
                )}
              </div>

              {/* Estimate for the chosen headcount, and the call to action */}
              <div className="mt-6">
                <div className="rounded-[var(--radius-control)] border border-line bg-surface px-4 py-3" aria-live="polite">
                  <p className="text-[13px] text-ink-faint">For {people.toLocaleString("en-PH")} employees</p>
                  {cost !== null ? (
                    <>
                      <p className="mt-0.5 flex flex-wrap items-baseline gap-x-2 text-[16.5px] font-semibold leading-6 tabular-nums text-ink">
                        <span>
                          About {peso(cost)} <span className="font-normal text-ink-soft">/ mo</span>
                        </span>
                        {promo.active && regCost !== null && (
                          <span className="text-[13.5px] font-normal text-ink-faint line-through">
                            {peso(regCost)}
                          </span>
                        )}
                      </p>
                      {promo.active && regCost !== null && regCost > cost && (
                        <p className="mt-1 text-[12.5px] font-medium text-accent-strong tabular-nums">
                          Pioneer savings: {peso(regCost - cost)} / mo ({peso((regCost - cost) * 12)} / yr)
                        </p>
                      )}
                    </>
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
        {promo.active
          ? `Estimates include the ${promo.percent}% limited-time offer for your first 12 months. Your quote confirms the final price.`
          : "Estimates use the list prices above. Your quote confirms the final price."}
      </p>
    </div>
  );
}

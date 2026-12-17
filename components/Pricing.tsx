import { Check, Minus } from "@phosphor-icons/react/ssr";
import { demoHref } from "@/lib/site";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { Reveal } from "./Reveal";

type Plan = {
  name: string;
  tagline: string;
  bestFor: string;
  price: string;
  priceNote: string;
  extra: string;
  cta: string;
  recommended?: boolean;
};

const plans: Plan[] = [
  {
    name: "Free",
    tagline: "Micro-Team Essentials",
    bestFor: "Micro-teams & trial runs",
    price: "₱0",
    priceNote: "/ mo (forever), up to 10 employees",
    extra: "Not available (upgrade to Starter)",
    cta: "Book a demo",
  },
  {
    name: "Starter",
    tagline: "Core Payroll & Timekeeping",
    bestFor: "Small single-company teams",
    price: "₱3,499",
    priceNote: "/ mo, up to 25 employees",
    extra: "₱75 / employee / mo",
    cta: "Book a demo",
  },
  {
    name: "Growth",
    tagline: "Full Payroll & Special Runs",
    bestFor: "Growing multi-shift & field teams",
    price: "₱6,599",
    priceNote: "/ mo, up to 120 employees",
    extra: "₱60 / employee / mo",
    cta: "Book a demo",
    recommended: true,
  },
  {
    name: "Enterprise",
    tagline: "Multi-Company & Dedicated Deployment",
    bestFor: "Multi-company groups & large headcounts",
    price: "Custom",
    priceNote: "starts at ₱14,999 / mo",
    extra: "Volume-discounted (from ₱45 / mo)",
    cta: "Talk to us",
  },
];

/** The limits table, one value per plan in the order Free, Starter, Growth, Enterprise. */
const limits: { label: string; values: [string, string, string, string] }[] = [
  { label: "Best for", values: ["Micro-teams & trial runs", "Small single-company teams", "Growing multi-shift & field teams", "Multi-company groups & large headcounts"] },
  { label: "Monthly price", values: ["₱0 / mo (forever)", "₱3,499 / mo (up to 25 employees)", "₱6,599 / mo (up to 120 employees)", "Custom (starts at ₱14,999 / mo)"] },
  { label: "Additional employee", values: ["Not available (upgrade to Starter)", "₱75 / employee / mo", "₱60 / employee / mo", "Volume-discounted (from ₱45 / mo)"] },
  { label: "Max active employees", values: ["Up to 10", "Up to 60", "Up to 400", "Unlimited"] },
  { label: "Companies", values: ["1 company", "1 company", "Up to 3 companies", "Unlimited"] },
  { label: "Admin / staff users", values: ["1 user (Admin only)", "Up to 5 users", "Up to 12 users", "Unlimited"] },
  { label: "Roles & permissions", values: ["Single Admin", "Default roles (Admin, HR, Timekeeper)", "Custom roles + per-user overrides", "Custom roles + per-user overrides"] },
  { label: "Pay classes / schedules", values: ["1 schedule", "Up to 2", "Unlimited", "Unlimited"] },
  { label: "History & activity logs", values: ["3 months", "6 months", "24 months", "Unlimited"] },
];

type Feature = { label: string; text?: string; items?: { label: string; text: string }[]; excluded?: boolean };

const tiers: { name: string; intro: string; plus?: string; features: Feature[] }[] = [
  {
    name: "Free",
    intro: "Built for very small teams (up to 10 employees) or payroll officers testing Kinsena on live cutoffs.",
    features: [
      { label: "Employee Records", text: "Basic employee profiles, automatic employee numbering, and salary setup." },
      { label: "Basic Timekeeping", text: "Biometric attendance file upload (.txt), up to 2 shift templates, holidays, DTR, overtime, undertime, and manhour computation." },
      { label: "Regular Payroll", text: "1 pay schedule, editable BIR / SSS / PhilHealth / Pag-IBIG tables, regular payroll computation, and approve & post workflow." },
      { label: "Essential Reports", text: "Company payroll journal (view/print) and department payslips." },
      { label: "Limits / Exclusions", text: "No Excel exports, no statutory upload files or BIR 1601-C/2316/Alphalist, no special runs (SDSA, 13th Month, Last Pay).", excluded: true },
    ],
  },
  {
    name: "Starter",
    intro: "Built for small businesses running straightforward semi-monthly or monthly payroll from biometric exports.",
    features: [
      { label: "Employee Records", text: "7-step employee profile wizard, automatic employee numbering, masterlist, salary & statutory benefits tracking." },
      { label: "Timekeeping", text: "Biometric attendance file upload (.txt), shift templates, holiday & leave types, DTR, overtime, undertime, leave & offset tracking, and manhour computation." },
      { label: "Regular Payroll", text: "Pay period setup (with one-click annual generator), payroll templates, editable BIR / SSS / PhilHealth / Pag-IBIG tables, batch payroll computation, hold/release salary with logged reasons, approve & post workflow." },
      { label: "Core Reports", text: "Company payroll journal (Excel export), per-employee journal, department payslips, cash salary list, and payroll reconciliation." },
      { label: "Monthly Statutory Reports", text: "Contribution summary, SSS, PhilHealth & Pag-IBIG monthly reports, and BIR 1601-C." },
    ],
  },
  {
    name: "Growth",
    intro: "Built for scaling companies with field/remote staff, loans/deductions, and full year-end compliance.",
    plus: "Everything in Starter, plus:",
    features: [
      {
        label: "Special Payroll Runs",
        items: [
          { label: "SDSA", text: "Employee loans, cash advances, recurring allowances, manual payments, and payment history." },
          { label: "13th Month Pay", text: "Adjustments, computation with unused leave conversion, accrual tracking, prooflist, reconciliation, and year-over-year comparison." },
          { label: "Last Pay", text: "Final pay computation, line-item edits, reference number posting, and final payslip generation." },
        ],
      },
      { label: "Timekeeping Automation", text: "SL/VL policy templates, leave reconciliation & remaining-leave tracking, mass shift assignment, and policy duplication." },
      { label: "Full Government & Year-End Compliance", text: "SSS & Pag-IBIG loan remittances, individual remittance history, BIR Alphalist (Schedules 1 & 2), batch BIR Form 2316 PDF generation with signatures, and year-end closing." },
      { label: "HR & Reporting Tools", text: "PAM & benefits approval queues, custom List Report Builder (custom filters, columns, and grouping), and custom roles with per-user permission overrides." },
    ],
  },
  {
    name: "Enterprise",
    intro: "Built for corporate groups managing multiple entities, high headcounts, and custom operational needs.",
    plus: "Everything in Growth, plus:",
    features: [
      { label: "Multi-Company Scale", text: "Unlimited companies, branches, staff users, and geofence locations with centralized pipeline monitoring." },
      { label: "Advanced Controls", text: "Permission-gated last-pay undo and full activity log archiving." },
      { label: "Dedicated Setup & Migration", text: "Assisted historical YTD / carry-in setup, employee data migration, dedicated database/hosting option, and team training." },
      { label: "Custom Add-Ons (Scoped)", text: "Custom bank disbursement file formats, accounting/ERP GL exports, or bespoke payslip layouts." },
    ],
  },
];

function FeatureItem({ label, text, excluded = false }: { label: string; text: string; excluded?: boolean }) {
  const Icon = excluded ? Minus : Check;
  return (
    <li className="flex gap-3">
      <Icon size={16} weight="bold" className={`mt-[3px] shrink-0 ${excluded ? "text-ink-faint" : "text-accent"}`} aria-hidden />
      <p className="text-[15px] leading-relaxed text-ink-soft">
        <span className="font-medium text-ink">{label}:</span> {text}
      </p>
    </li>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-strong">Pricing</p>
          <h2 className="mt-4 max-w-[20ch] text-3xl font-semibold tracking-tight md:text-5xl md:leading-[1.05]">Pricing & limits overview</h2>
          <p className="mt-5 max-w-[60ch] text-[16.5px] leading-relaxed text-ink-soft">
            Pick the plan that fits your headcount and how many companies you run. Every plan starts with a demo on your own data.
          </p>
        </Reveal>

        {/* Plan cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-[var(--radius-panel)] border p-7 md:p-8 ${
                  p.recommended ? "border-accent bg-surface shadow-[0_18px_50px_-24px_oklch(0.5_0.105_165/0.45)]" : "border-line bg-surface"
                }`}
              >
                {p.recommended && (
                  <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-accent-ink">
                    Recommended
                  </span>
                )}
                <h3 className="text-xl font-semibold text-ink">{p.name}</h3>
                <p className="mt-1 text-[14.5px] text-accent-strong">{p.tagline}</p>
                <p className="mt-4 text-[15px] leading-snug text-ink-soft">Best for: {p.bestFor}</p>
                <div className="mt-6 border-t border-line pt-6">
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-4xl font-semibold tracking-tight text-navy">{p.price}</span>
                    <span className="text-[15px] text-ink-soft">{p.priceNote}</span>
                  </p>
                  <p className="mt-2 text-[14.5px] text-ink-soft">
                    Additional employee: <span className="font-medium text-ink">{p.extra}</span>
                  </p>
                </div>
                <div className="mt-auto pt-8">
                  {p.recommended ? (
                    <PrimaryButton href={demoHref} className="w-full">{p.cta}</PrimaryButton>
                  ) : (
                    <SecondaryButton href={demoHref} className="w-full">{p.cta}</SecondaryButton>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Limits table; scrolls sideways on small screens. */}
        <Reveal className="mt-16">
          <h3 className="text-2xl font-semibold tracking-tight">Compare limits</h3>
          <div className="mt-6 overflow-x-auto rounded-[var(--radius-panel)] border border-line bg-surface">
            <table className="w-full min-w-[900px] border-collapse text-left text-[15px]">
              <caption className="sr-only">Limits for the Free, Starter, Growth and Enterprise plans</caption>
              <thead>
                <tr className="border-b border-line bg-sunken">
                  <th scope="col" className="px-5 py-4 font-medium text-ink-soft">
                    <span className="sr-only">Limit</span>
                  </th>
                  {plans.map((p) => (
                    <th key={p.name} scope="col" className={`px-5 py-4 font-semibold ${p.recommended ? "text-accent-strong" : "text-ink"}`}>
                      {p.name}
                      {p.recommended && <span className="ml-2 font-normal text-ink-soft">(Recommended)</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {limits.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-b-0">
                    <th scope="row" className="w-[18%] px-5 py-4 align-top font-medium text-ink">{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={i} className={`px-5 py-4 align-top text-ink-soft ${plans[i].recommended ? "bg-accent-soft/50" : ""}`}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* What each tier includes */}
        <Reveal className="mt-16">
          <h3 className="text-2xl font-semibold tracking-tight">Tier breakdown & included features</h3>
        </Reveal>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {tiers.map((t, ti) => (
            <Reveal key={t.name} delay={ti * 0.06} className="h-full">
              <div className="h-full rounded-[var(--radius-panel)] border border-line bg-surface p-7 md:p-8">
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-faint">{ti + 1}. {t.name}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">{t.intro}</p>
                {t.plus && <p className="mt-5 text-[14.5px] font-semibold text-accent-strong">{t.plus}</p>}
                <ul className="mt-4 space-y-4">
                  {t.features.map((f) =>
                    f.items ? (
                      <li key={f.label}>
                        <p className="flex gap-3 text-[15px] font-medium text-ink">
                          <Check size={16} weight="bold" className="mt-[3px] shrink-0 text-accent" aria-hidden />
                          {f.label}:
                        </p>
                        <ul className="mt-3 space-y-3 border-l-2 border-line-strong pl-4 ml-[7px]">
                          {f.items.map((s) => (
                            <li key={s.label} className="text-[15px] leading-relaxed text-ink-soft">
                              <span className="font-medium text-ink">{s.label}:</span> {s.text}
                            </li>
                          ))}
                        </ul>
                      </li>
                    ) : (
                      <FeatureItem key={f.label} label={f.label} text={f.text ?? ""} excluded={f.excluded} />
                    ),
                  )}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

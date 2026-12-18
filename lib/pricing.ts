export type PlanFeature = { label: string; detail: string };

/** Active limited-time offer applied across plan cards, the estimator, and structured data. */
export const promo = {
  active: true,
  discount: 0.25,
  percent: 25,
  label: "Limited-time pioneer offer",
  headline: "Register as a pioneer client and save 25% for your first 12 months.",
  summary: "Early businesses that register with us lock in 25% off both the monthly base plan and extra-employee rates for a full year.",
  cta: "Register as a pioneer",
} as const;

export function applyPromo(amount: number): number {
  return promo.active ? Math.round(amount * (1 - promo.discount)) : amount;
}

export type Plan = {
  name: string;
  tagline: string;
  bestFor: string;
  /** Regular monthly base price in pesos; null for a custom quote. */
  base: number | null;
  /** Employees covered by the base price. */
  included: number | null;
  /** Regular price per employee above `included`. */
  perExtra: number | null;
  /** Most active employees the plan allows; null for unlimited. */
  max: number | null;
  extraLabel: string;
  promoExtraLabel?: string;
  customNote?: string;
  /** Regular starting monthly price in pesos for structured data when `base` is null. */
  startingPrice?: number;
  cta: string;
  plus?: string;
  features: PlanFeature[];
};

/** Shared between PricingPlans and SoftwareApplication structured data so prices never drift. */
export const plans: Plan[] = [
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
      { label: "Employee records", detail: "6-step profile wizard, automatic employee numbers, masterlist, salary and statutory benefits." },
      { label: "Timekeeping", detail: "Biometric file upload, shifts, holiday and leave types, DTR, overtime, undertime, leave, offsets and manhours." },
      { label: "Regular payroll", detail: "Pay periods with a one-click year generator, payroll templates, editable BIR, SSS, PhilHealth and Pag-IBIG tables, batch computation, hold and release with reasons, approve and post." },
      { label: "Core reports", detail: "Payroll journal with Excel export, employee journal, department payslips, cash salary list and reconciliation." },
      { label: "Monthly government reports", detail: "Contribution summary, SSS, PhilHealth and Pag-IBIG reports, and BIR 1601-C." },
      { label: "Included subdomain", detail: "Your own Kinsena subdomain for your team to sign in." },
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
      { label: "Custom domain", detail: "Run Kinsena on a custom domain of your choice." },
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
    promoExtraLabel: "Volume-discounted, from ₱34 per employee (reg. ₱45)",
    customNote: "Starts at ₱14,999 / mo",
    startingPrice: 14999,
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

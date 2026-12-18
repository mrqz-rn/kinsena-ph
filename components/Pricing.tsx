import { site } from "@/lib/site";
import { PricingPlans } from "./PricingPlans";
import { Reveal } from "./Reveal";

const planNames = ["Starter", "Growth", "Enterprise"] as const;

/** Limits per plan, in the order Starter, Growth, Enterprise. Prices live on the plans above. */
const limits: { label: string; values: [string, string, string] }[] = [
  { label: "Max active employees", values: ["Up to 60", "Up to 400", "Unlimited"] },
  { label: "Companies", values: ["1 company", "Up to 3 companies", "Unlimited"] },
  { label: "Admin and staff users", values: ["Up to 5 users", "Up to 12 users", "Unlimited"] },
  { label: "Roles and permissions", values: ["Default roles (Admin, HR, Timekeeper)", "Custom roles and per-user overrides", "Custom roles and per-user overrides"] },
  { label: "Security and 2FA", values: ["Google Authenticator 2FA + encrypted API", "Google Authenticator 2FA + encrypted API", "Google Authenticator 2FA + encrypted API"] },
  { label: "Domain", values: ["Included subdomain", "Custom domain of your choice", "Custom domain of your choice"] },
  { label: "Pay classes and schedules", values: ["Up to 2", "Unlimited", "Unlimited"] },
  { label: "History and activity logs", values: ["6 months", "24 months", "Unlimited"] },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-line pb-28 pt-24 md:pb-36 md:pt-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-strong">Pricing</p>
            <h2 className="mt-4 max-w-[18ch] text-3xl font-semibold tracking-tight [text-wrap:balance] md:text-5xl md:leading-[1.05]">
              Priced by the people on your payroll.
            </h2>
          </div>
          <p className="max-w-[52ch] text-[16.5px] leading-relaxed text-ink-soft [text-wrap:pretty]">
            Every plan runs timekeeping, payroll and the monthly government reports. Bigger plans add special runs, year-end forms and more companies. Every plan starts with a demo on your own data.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mt-12">
          <PricingPlans />
        </Reveal>

        {/* Limits only; sideways scroll on small screens. */}
        <Reveal className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h3 className="text-2xl font-semibold tracking-tight">Compare limits</h3>
            <p className="text-[14.5px] text-ink-soft">
              Questions about a plan? Email{" "}
              <a href={`mailto:${site.contactEmail}`} className="font-medium text-accent-strong underline-offset-2 hover:underline">
                {site.contactEmail}
              </a>
            </p>
          </div>
          <div className="mt-6 overflow-x-auto rounded-[var(--radius-panel)] border border-line bg-surface">
            <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
              <caption className="sr-only">Limits for the Starter, Growth and Enterprise plans</caption>
              <thead>
                <tr className="border-b border-line bg-sunken">
                  <th scope="col" className="w-[24%] px-5 py-4 font-medium text-ink-soft">
                    <span className="sr-only">Limit</span>
                  </th>
                  {planNames.map((name) => (
                    <th key={name} scope="col" className="px-5 py-4 font-semibold text-ink">{name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {limits.map((row) => (
                  <tr key={row.label} className="border-b border-line transition-colors last:border-b-0 hover:bg-sunken/60">
                    <th scope="row" className="px-5 py-4 align-top font-medium text-ink">{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={i} className={`px-5 py-4 align-top tabular-nums ${v === "Unlimited" ? "font-medium text-accent-strong" : "text-ink-soft"}`}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

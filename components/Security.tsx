import { DeviceMobile, Key, LockKey, ShieldCheck, Fingerprint, Scales } from "@phosphor-icons/react/ssr";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const pillars = [
  {
    icon: DeviceMobile,
    title: "Two-factor authentication (2FA)",
    body: "Sign in with Google Authenticator, Authy or any TOTP app. Codes are checked server-side before a session token is issued, with anti-replay checks, eight single-use recovery codes and admin reset if a phone is lost.",
  },
  {
    icon: LockKey,
    title: "Encrypted payloads and responses",
    body: "On top of HTTPS/TLS, web requests and JSON responses are sealed with ephemeral ECDH (P-256) and AES-256-GCM session keys held only in memory, never in browser storage.",
  },
  {
    icon: ShieldCheck,
    title: "Role-scoped PII and least privilege",
    body: "Every module and approval checks server-side permissions. Non-HR roles receive only lookup fields — never salaries, bank accounts, TINs or statutory numbers.",
  },
  {
    icon: Key,
    title: "Password controls and audit trail",
    body: "Admin-created accounts and password resets require a new password on next sign-in and end active sessions. Payroll runs, holds, postings, 2FA events and role edits go to an activity log.",
  },
];

const notes = [
  {
    icon: Fingerprint,
    title: "Hardened headers, rate limits and safe exports",
    body: "Strict Content-Security-Policy, HSTS, clickjacking protection, throttled sign-ins and formula-safe Excel and CSV exports are built in.",
  },
  {
    icon: Scales,
    title: "Designed for Philippine Data Privacy Act compliance",
    body: "Salary changes and benefits wait for approval before payroll uses them, and every sensitive action is tied to a verified user.",
  },
];

export function Security() {
  return (
    <section id="security" className="border-t border-line bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          label="Security and 2FA"
          title="Built for salaries, TINs and statutory IDs."
          description="Payroll records are the most sensitive data a company holds. Kinsena protects every sign-in with two-factor authentication, encrypts web traffic end to end, and limits every endpoint to the role that needs it."
        />

        <Stagger stagger={0.06} className="mt-14 grid gap-5 md:grid-cols-2">
          {pillars.map((p) => (
            <StaggerItem key={p.title} className="h-full">
              <div className="group h-full rounded-[var(--radius-panel)] border border-line bg-canvas p-7 shadow-[0_2px_10px_-4px_oklch(0.22_0.012_260/0.05)] will-change-transform transition-[border-color,box-shadow,transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-accent/45 hover:bg-surface hover:shadow-[0_20px_40px_-20px_oklch(0.35_0.06_170/0.26)] md:p-8">
                <div className="flex items-center gap-3.5">
                  <span className="inline-grid size-10 shrink-0 place-items-center rounded-[10px] bg-accent-soft text-accent-strong transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-3 group-hover:scale-110">
                    <p.icon size={20} weight="duotone" aria-hidden />
                  </span>
                  <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
                </div>
                <p className="mt-3.5 text-[15px] leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.12} className="mt-5">
          <div className="grid gap-6 rounded-[var(--radius-panel)] bg-navy-soft p-6 md:grid-cols-2 md:gap-10 md:p-8">
            {notes.map((n) => (
              <div key={n.title} className="flex gap-4">
                <n.icon size={24} weight="duotone" className="mt-0.5 shrink-0 text-navy" />
                <div>
                  <h3 className="text-[16px] font-semibold text-ink">{n.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{n.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

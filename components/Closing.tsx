import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimple, FacebookLogo, MapPin, Phone } from "@phosphor-icons/react/ssr";
import { demoHref, site } from "@/lib/site";
import { PrimaryButton } from "./Buttons";
import { Reveal } from "./Reveal";

export function Closing() {
  return (
    <section id="demo" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-accent-soft px-7 py-14 md:px-14 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full opacity-70 blur-3xl motion-safe:animate-[ambient-float_14s_ease-in-out_infinite]"
            style={{ background: "radial-gradient(closest-side, oklch(0.88 0.07 185 / 0.7), transparent)" }}
          />
          <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="max-w-[22ch] text-3xl font-semibold tracking-tight md:text-[2.4rem] md:leading-[1.1]">
                Bring one of your own cutoffs and watch it run.
              </h2>
              <p className="mt-4 max-w-[52ch] text-[16.5px] leading-relaxed text-ink-soft">
                We load a sample of your biometric file and employees, then take it through timekeeping, payroll and payslips with you.
              </p>
            </div>
            <PrimaryButton href={demoHref} className="h-12 px-6 text-base">Book a demo</PrimaryButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const productLinks = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#payslips", label: "Payslips" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

const complianceLinks = [
  { href: "/#government", label: "Government & BIR" },
  { href: "/#security", label: "Security & 2FA" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          {/* Brand column */}
          <div>
            <Link href="/#top" className="inline-flex items-center gap-2.5">
              <Image src="/brand/kinsena-mark-512.png" alt="" width={32} height={32} className="rounded-[8px]" />
              <span className="text-[20px] font-semibold tracking-tight text-white">Kinsena</span>
            </Link>
            <p className="mt-4 max-w-[34ch] text-[14.5px] leading-relaxed text-white/70">
              Philippine payroll software, timekeeping and government reports built for HR and payroll teams.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kinsena PH on Facebook"
                className="grid size-9 place-items-center rounded-[10px] border border-white/15 bg-white/5 text-white/75 transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#4fd1a5]/60 hover:bg-white/10 hover:text-white"
              >
                <FacebookLogo size={17} weight="duotone" aria-hidden />
              </a>
              <a
                href={`mailto:${site.contactEmail}`}
                aria-label={`Email ${site.contactEmail}`}
                className="grid size-9 place-items-center rounded-[10px] border border-white/15 bg-white/5 text-white/75 transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#4fd1a5]/60 hover:bg-white/10 hover:text-white"
              >
                <EnvelopeSimple size={17} weight="duotone" aria-hidden />
              </a>
              <a
                href={site.contactPhoneHref}
                aria-label={`Call ${site.contactPhone}`}
                className="grid size-9 place-items-center rounded-[10px] border border-white/15 bg-white/5 text-white/75 transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#4fd1a5]/60 hover:bg-white/10 hover:text-white"
              >
                <Phone size={17} weight="duotone" aria-hidden />
              </a>
            </div>
          </div>

          {/* Product column */}
          <nav aria-label="Product">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white">Product</h2>
            <ul className="mt-5 space-y-3 text-[14.5px] text-white/70">
              {productLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors duration-200 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Compliance & Legal column */}
          <nav aria-label="Compliance and legal">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white">Compliance</h2>
            <ul className="mt-5 space-y-3 text-[14.5px] text-white/70">
              {complianceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors duration-200 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Get in touch column */}
          <div>
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white">Get in touch</h2>
            <ul className="mt-5 space-y-3.5 text-[14.5px] text-white/75">
              <li className="flex items-center gap-3">
                <MapPin size={17} weight="duotone" className="shrink-0 text-[#4fd1a5]" aria-hidden />
                <span>{site.location}</span>
              </li>
              <li>
                <a
                  href={site.contactPhoneHref}
                  className="inline-flex items-center gap-3 tabular-nums transition-colors duration-200 hover:text-white"
                >
                  <Phone size={17} weight="duotone" className="shrink-0 text-[#4fd1a5]" aria-hidden />
                  <span>{site.contactPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="inline-flex items-center gap-3 transition-colors duration-200 hover:text-white"
                >
                  <EnvelopeSimple size={17} weight="duotone" className="shrink-0 text-[#4fd1a5]" aria-hidden />
                  <span>{site.contactEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors duration-200 hover:text-white"
                >
                  <FacebookLogo size={17} weight="duotone" className="shrink-0 text-[#4fd1a5]" aria-hidden />
                  <span>Kinsena PH</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kinsena. All rights reserved.</p>
          <p>Philippine Payroll &amp; Timekeeping Software</p>
        </div>
      </div>
    </footer>
  );
}

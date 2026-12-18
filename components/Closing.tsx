import Image from "next/image";
import Link from "next/link";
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
            className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full opacity-70 blur-3xl"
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

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <Image src="/brand/kinsena-mark-512.png" alt="" width={28} height={28} className="rounded-[7px]" />
          <div>
            <p className="font-semibold text-navy">Kinsena</p>
            <p className="text-[13.5px] text-ink-faint">Philippine payroll software, timekeeping and government reports</p>
          </div>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3 text-[14.5px] text-ink-soft">
          <Link href="/#how" className="hover:text-ink">How it works</Link>
          <Link href="/#features" className="hover:text-ink">Features</Link>
          <Link href="/#government" className="hover:text-ink">Government</Link>
          <Link href="/#pricing" className="hover:text-ink">Pricing</Link>
          <Link href="/#faq" className="hover:text-ink">FAQ</Link>
          <Link href="/privacy" className="hover:text-ink">Privacy</Link>
          <Link href="/terms" className="hover:text-ink">Terms</Link>
        </nav>
        <div className="text-[13.5px] text-ink-faint md:text-right">
          <a href={`mailto:${site.contactEmail}`} className="font-medium text-ink-soft hover:text-ink">{site.contactEmail}</a>
          <p className="mt-1">© 2026 Kinsena</p>
        </div>
      </div>
    </footer>
  );
}

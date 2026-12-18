import { demoHref } from "@/lib/site";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { HeroShot } from "./HeroShot";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Faint green-to-teal wash from the logo, behind the product shot. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[30%] h-[720px] w-[1200px] -translate-x-1/2 rounded-full opacity-70 blur-3xl motion-safe:animate-[ambient-float_14s_ease-in-out_infinite]"
        style={{ background: "radial-gradient(closest-side, oklch(0.9 0.07 172 / 0.6), oklch(0.93 0.05 200 / 0.3) 60%, transparent)" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 pt-14 md:px-8 md:pt-20">
        <h1 className="max-w-[21ch] text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] text-ink md:text-6xl lg:text-[4.25rem]">
          Philippine payroll, from biometric logs to BIR&nbsp;2316.
        </h1>
        <div className="mt-8 grid gap-7 md:mt-10 md:grid-cols-12 md:items-end">
          <Reveal delay={0.08} className="md:col-span-7">
            <p className="max-w-[48ch] text-[17px] leading-relaxed text-ink-soft md:text-lg">
              Payroll software and timekeeping system for Philippine HR teams. Run semi-monthly payroll, 13th month, last pay and government reports in one web app.
            </p>
          </Reveal>
          <Reveal delay={0.14} className="md:col-span-5">
            <div className="flex flex-wrap gap-3 md:justify-end">
              <PrimaryButton href={demoHref}>Book a demo</PrimaryButton>
              <SecondaryButton href="#how">See how it works</SecondaryButton>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="relative mx-auto mt-14 max-w-[1240px] px-3 pb-10 md:mt-16 md:px-8">
        <HeroShot />
      </div>
    </section>
  );
}

"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Calculator, FileText, ListChecks, LockKey, UploadSimple, type Icon } from "@phosphor-icons/react";
import { screens } from "@/lib/screens";

type Step = { icon: Icon; title: string; body: string; screen: StaticImageData; screenName: string; alt: string; contain?: boolean };

const steps: Step[] = [
  {
    icon: UploadSimple, title: "Upload the biometric file",
    body: "Drop the device export. Every punch lands in one log and is matched to an employee by biometric ID. Re-uploads skip what is already there.",
    screen: screens.attendance, screenName: "Attendance upload", alt: "Attendance logs matched to employees by biometric ID",
  },
  {
    icon: ListChecks, title: "Review each person's time",
    body: "Daily time records with lates, undertime and night differential, plus overtime, leave, offsets and official business on the same screen.",
    screen: screens.timekeeping, screenName: "Employee timekeeping", alt: "Daily time record for a night-shift employee",
  },
  {
    icon: LockKey, title: "Post timekeeping and manhours",
    body: "Lock the cutoff so nobody edits hours under a running payroll. The pipeline shows where every pay period stands.",
    screen: screens.pipeline, screenName: "Pipeline monitor", alt: "Pipeline monitor with timekeeping, manhour and payroll posted for every November pay period",
  },
  {
    icon: Calculator, title: "Compute and review the journal",
    body: "Payroll runs in batches with progress. Check the journal against the last cutoff, hold a salary with a reason, then approve and post.",
    screen: screens.journal, screenName: "Payroll journal", alt: "Payroll journal by department with a comparison to the previous period",
  },
  {
    icon: FileText, title: "Print payslips",
    body: "Each slip shows hours, deductions, year to date figures and loan balances. Government reports read the same posted numbers.",
    screen: screens.payslip, screenName: "Payslip", alt: "A printed Kinsena payslip", contain: true,
  },
];

function StepItem({ step, index, active, onActive }: { step: Step; index: number; active: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  // A step becomes current when it crosses the middle band of the viewport.
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => { if (inView) onActive(index); }, [inView, index, onActive]);
  const Icon = step.icon;
  const jump = () => ref.current?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });

  return (
    <li ref={ref} className="lg:flex lg:min-h-[72vh] lg:items-center">
      {/* Two columns: icon and rail on the left, text on the right, so text never meets the line. */}
      <div className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-5 md:gap-x-6">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={jump}
            aria-label={`Go to: ${step.title}`}
            aria-current={active ? "step" : undefined}
            className={`relative z-[1] grid size-11 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-500 hover:scale-105 ${active ? "border-accent bg-accent text-accent-ink" : "border-line-strong bg-surface text-accent"}`}
          >
            <Icon size={21} weight="duotone" />
          </button>
        </div>
        <div className={`min-w-0 transition-opacity duration-500 ${active ? "opacity-100" : "lg:opacity-40"}`}>
          <button type="button" onClick={jump} className="mt-1.5 text-left">
            <h3 className="text-2xl font-semibold tracking-tight md:text-[1.75rem] md:leading-tight">{step.title}</h3>
          </button>
          <p className="mt-3 max-w-[44ch] text-[16.5px] leading-relaxed text-ink-soft">{step.body}</p>
        </div>
        {/* Small screens: the screenshot sits under its own step, full width. */}
        <div className="col-span-2 mt-7 overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface lg:hidden">
          <p className="border-b border-line px-4 py-2.5 text-[13px] font-medium text-ink-soft">{step.screenName}</p>
          <div className={step.contain ? "bg-white p-3" : ""}>
            <Image src={step.screen} alt={step.alt} placeholder="blur" sizes="100vw" className="h-auto w-full" />
          </div>
        </div>
      </div>
    </li>
  );
}

export function Walkthrough() {
  const [active, setActive] = useState(0);
  const onActive = useCallback((i: number) => setActive(i), []);
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start center", "end center"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="how" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
        <h2 className="max-w-[20ch] text-3xl font-semibold tracking-tight md:text-5xl md:leading-[1.05]">Follow one cutoff from the biometric file to the payslip.</h2>
        <p className="mt-5 max-w-[56ch] text-[16.5px] leading-relaxed text-ink-soft">Five steps, in the order your team already works. Scroll, or pick a step, and the screen follows.</p>

        <div className="mt-14 grid gap-16 lg:mt-4 lg:grid-cols-12 lg:gap-10">
          <div className="relative lg:col-span-5">
            {/* Progress rail through the icon column, filled as the reader moves through the steps. */}
            <div aria-hidden className="absolute bottom-[14vh] left-[21.5px] top-0 hidden w-px bg-line lg:block">
              <motion.div className="h-full w-full origin-top bg-accent" style={{ scaleY: reduce ? 1 : fill }} />
            </div>
            <ol ref={list} className="space-y-16 lg:space-y-0 lg:pb-[14vh]">
              {steps.map((s, i) => (
                <StepItem key={s.title} step={s} index={i} active={active === i} onActive={onActive} />
              ))}
            </ol>
          </div>

          {/* Wide screens: the app stays pinned and changes screen with the step. */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-24 flex h-[calc(100dvh-8rem)] items-center">
              <div className="w-full overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface shadow-[0_40px_100px_-50px_oklch(0.35_0.06_200/0.5)]">
                <div className="relative h-10 border-b border-line bg-canvas">
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.p
                      key={active}
                      className="absolute inset-0 flex items-center px-4 text-[13px] font-medium text-ink-soft"
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      {steps[active].screenName}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <div className="relative aspect-[2320/1800]">
                  {steps.map((s, i) => (
                    <motion.div
                      key={s.title}
                      className={`absolute inset-0 ${s.contain ? "grid place-items-center bg-white p-8" : ""}`}
                      initial={false}
                      animate={{ opacity: active === i ? 1 : 0, scale: active === i || reduce ? 1 : 1.03, y: active === i || reduce ? 0 : 12 }}
                      transition={{ duration: reduce ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden={active !== i}
                    >
                      <Image
                        src={s.screen}
                        alt={s.alt}
                        placeholder="blur"
                        sizes="(min-width: 1280px) 720px, 58vw"
                        className={s.contain ? "h-auto max-h-full w-full object-contain" : "h-full w-full object-cover object-left-top"}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

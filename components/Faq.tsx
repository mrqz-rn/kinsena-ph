"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { faqs } from "@/lib/faq";
import { SectionHeader } from "./SectionHeader";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const base = useId();

  return (
    <section id="faq" className="border-t border-line bg-canvas py-24 md:py-28">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <SectionHeader
          label="FAQ"
          title="Questions payroll teams ask first."
        />

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-[var(--radius-panel)] border bg-surface will-change-transform transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? "border-accent/45 shadow-[0_14px_34px_-18px_oklch(0.35_0.06_170/0.26)]"
                    : "border-line shadow-[0_1px_3px_oklch(0.22_0.012_260/0.04)] hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_12px_26px_-16px_oklch(0.22_0.012_260/0.14)]"
                }`}
              >
                <h3>
                  <motion.button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    whileTap={reduce ? undefined : { scale: 0.995 }}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[16.5px] font-semibold text-ink md:px-7"
                  >
                    {f.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 24 }}
                      className="grid size-7 shrink-0 place-items-center text-accent"
                    >
                      <Plus size={18} weight="bold" />
                    </motion.span>
                  </motion.button>
                </h3>
                <motion.div
                  id={`${base}-a${i}`}
                  role="region"
                  aria-labelledby={`${base}-q${i}`}
                  aria-hidden={!isOpen}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[68ch] px-6 pb-6 text-[15.5px] leading-relaxed text-ink-soft md:px-7">{f.a}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

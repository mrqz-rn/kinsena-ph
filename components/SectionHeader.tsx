"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./Reveal";

type SectionHeaderProps = {
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

/** Centered section header with an animated jade dash, uppercase label, balanced display heading and optional subtitle. */
export function SectionHeader({ label, title, description, className = "" }: SectionHeaderProps) {
  const reduce = useReducedMotion();
  return (
    <Reveal className={`mx-auto max-w-3xl text-center ${className}`}>
      <p className="inline-flex items-center justify-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-accent-strong">
        <motion.span
          aria-hidden
          className="h-[2px] w-5 origin-left rounded-full bg-accent"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        />
        {label}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-ink [text-wrap:balance] md:text-5xl md:leading-[1.06]">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-soft [text-wrap:pretty]">
          {description}
        </p>
      )}
    </Reveal>
  );
}

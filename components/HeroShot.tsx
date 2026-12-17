"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { screens } from "@/lib/screens";

/**
 * The dashboard screenshot starts tilted back and flattens as the reader scrolls toward it,
 * so the product "lands" in front of them. Flat and static under reduced motion.
 */
export function HeroShot() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.18"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <div ref={ref} className="[perspective:1600px]">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          style={reduce ? undefined : { rotateX, scale, y, transformOrigin: "50% 0%" }}
          className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface p-1.5 shadow-[0_40px_120px_-40px_oklch(0.35_0.06_200/0.45)] md:p-2"
        >
          <Image
            src={screens.dashboard}
            alt="Kinsena dashboard led by workforce figures: active employees, new hires, turnover, tenure and more, then pay periods in progress"
            preload
            placeholder="blur"
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="h-auto w-full rounded-[10px]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

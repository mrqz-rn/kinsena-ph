"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/** A thin jade line under the nav showing how far down the page the reader is. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-accent" style={{ scaleX: reduce ? scrollYProgress : scaleX }} />;
}

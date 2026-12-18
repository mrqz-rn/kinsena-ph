"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "@phosphor-icons/react";

const faqs = [
  {
    q: "Which biometric devices does it work with?",
    a: "Any device that exports a text file with the biometric ID and the punch time, separated by tabs, commas, semicolons or spaces. Re-uploading the same file skips punches already loaded.",
  },
  {
    q: "Can it pay both monthly and daily rated employees?",
    a: "Yes. Pay classes set the frequency and rate type, and each pay template decides which amount SSS, PhilHealth, Pag-IBIG and tax are computed on and in which cutoff.",
  },
  {
    q: "What happens if we find a mistake after computing?",
    a: "Until the journal is posted you can recompute, or reject it with a reason, which clears the unposted results. A posted last pay can only be undone by someone given that permission, and the reason is kept.",
  },
  {
    q: "Who can see salaries?",
    a: "Only the roles you allow. Each role gets the modules and actions you tick, and you can add or remove access for one person without changing their role. Non-HR roles only see employee lookup fields, never salaries, bank accounts or statutory numbers.",
  },
  {
    q: "How are sign-ins and payroll data protected?",
    a: "Staff accounts support two-factor authentication with Google Authenticator (or any TOTP app) plus eight single-use recovery codes, enforced server-side before a session token is issued. Web requests and JSON responses are also encrypted with ephemeral ECDH and AES-256-GCM session keys over HTTPS, and admin password resets require a new password on next sign-in.",
  },
  {
    q: "Can we take the numbers out?",
    a: "Journals, reports and the 13th month list export to Excel. The 2316 comes out as a PDF on the official form.",
  },
  {
    q: "We started mid-year. Will the 13th month be right?",
    a: "Add the earlier months as 13th month adjustments when you go live. They are added to what Kinsena computes from the payrolls it ran.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const base = useId();

  return (
    <section id="faq" className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-28 lg:grid-cols-12">
        <h2 className="text-3xl font-semibold tracking-tight md:text-5xl md:leading-[1.05] lg:col-span-4">Questions payroll teams ask first.</h2>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line first:border-t">
                <h3>
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-[17.5px] font-medium text-ink"
                  >
                    {f.q}
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: reduce ? 0 : 0.25 }} className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong text-ink-soft">
                      <Plus size={15} weight="bold" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${base}-a${i}`}
                      role="region"
                      aria-labelledby={`${base}-q${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[68ch] pb-7 text-[16px] leading-relaxed text-ink-soft">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

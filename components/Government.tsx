import { CalendarBlank, FileText, PencilSimpleLine, UserCheck } from "@phosphor-icons/react/ssr";
import { Reveal } from "./Reveal";

const groups = [
  {
    title: "Every month",
    icon: CalendarBlank,
    items: ["Contribution summary", "SSS report and upload file", "PhilHealth report and upload file", "Pag-IBIG contributions", "SSS and Pag-IBIG loan remittances", "Individual remittance", "BIR 1601-C"],
  },
  {
    title: "At year end",
    icon: FileText,
    items: ["Alphalist, schedules 1 and 2", "BIR Form 2316 on the official form, with signatures", "13th month and leave conversion", "Year-end closing"],
  },
];

const notes = [
  {
    icon: UserCheck,
    title: "Minimum wage earners are handled",
    body: "Their statutory minimum wage, holiday pay and premiums stay non-taxable all the way to the 2316.",
  },
  {
    icon: PencilSimpleLine,
    title: "Contribution and tax tables you can edit",
    body: "Update the SSS, PhilHealth, Pag-IBIG and tax tables yourself when a new circular comes out.",
  },
];

const marquee = ["BIR 1601-C", "BIR 2316", "Alphalist", "SSS contributions", "PhilHealth contributions", "Pag-IBIG contributions", "SSS loans", "Pag-IBIG loans", "13th month", "Last pay"];

export function Government() {
  return (
    <section id="government" className="overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-strong">Government and year-end</p>
          <h2 className="mt-4 max-w-[20ch] text-3xl font-semibold tracking-tight md:text-5xl md:leading-[1.05]">Remittances and BIR forms, straight from posted payroll.</h2>
          <p className="mt-5 max-w-[60ch] text-[16.5px] leading-relaxed text-ink-soft">
            Reports read the same numbers the payslips show, so the 1601-C, the alphalist and each 2316 agree with what employees were paid.
          </p>
        </Reveal>
      </div>

      {/* The breadth of filings, drifting slowly; it stops for reduced motion and on hover. */}
      <div className="group relative mt-14 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden>
        <div className="flex w-max gap-4 motion-safe:animate-[marquee_48s_linear_infinite] group-hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="whitespace-nowrap rounded-full border border-line-strong bg-surface px-6 py-3 text-[17px] font-medium text-ink">{m}</span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-7xl gap-5 px-5 md:grid-cols-[1.3fr_1fr] md:px-8">
        {groups.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 0.06}>
            <div className="h-full rounded-[var(--radius-panel)] border border-line bg-surface p-7 md:p-9">
              <div className="flex items-center gap-3">
                <g.icon size={22} weight="duotone" className="text-accent" />
                <h3 className="text-lg font-semibold">{g.title}</h3>
              </div>
              <ul className="mt-6 grid gap-x-6 gap-y-3 text-[15px] text-ink sm:grid-cols-2">
                {g.items.map((item) => <li key={item} className="border-l-2 border-line-strong pl-3 leading-snug">{item}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mx-auto mt-5 max-w-7xl px-5 md:px-8">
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
    </section>
  );
}

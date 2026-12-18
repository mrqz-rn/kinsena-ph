import {
  CalendarBlank,
  Check,
  FilePdf,
  FileText,
  PencilSimpleLine,
  ShieldCheck,
  UserCheck,
} from "@phosphor-icons/react/ssr";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const cards = [
  {
    icon: FileText,
    iconBg: "bg-navy text-white",
    title: "BIR Alphalist & 1601-C",
    body: "Monthly withholding tax on BIR 1601-C and year-end Alphalist schedules 1 and 2, built directly from posted payroll.",
    tag: "Monthly & year-end",
  },
  {
    icon: FilePdf,
    iconBg: "bg-accent text-accent-ink",
    title: "BIR Form 2316",
    body: "Batch BIR Form 2316 generated on the official PDF form with signatory images, ready to print or distribute to employees.",
    tag: "Official PDF form",
  },
  {
    icon: ShieldCheck,
    iconBg: "bg-[#167b7e] text-white",
    title: "Government Contributions",
    body: "SSS, PhilHealth and Pag-IBIG contribution summaries, upload files and loan remittances from editable agency tables.",
    tag: "Editable tables",
  },
  {
    icon: CalendarBlank,
    iconBg: "bg-accent-strong text-accent-ink",
    title: "13th Month & Last Pay",
    body: "13th month pay with adjustments and unused leave conversion, plus final pay with loan settlement and year-end closing.",
    tag: "No spreadsheets",
  },
];

const badges = [
  "BIR 1601-C",
  "BIR Form 2316",
  "Alphalist schedules 1 & 2",
  "SSS, PhilHealth & Pag-IBIG",
  "SSS & Pag-IBIG loans",
  "Minimum wage earners",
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

export function Government() {
  return (
    <section id="government" className="bg-canvas py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          label="Philippine compliance"
          title="Remittances and BIR forms, straight from posted payroll."
          description="Reports read the same numbers the payslips show, so the 1601-C, the alphalist and each BIR Form 2316 agree with what employees were paid."
        />

        <Stagger stagger={0.06} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <StaggerItem key={card.title} className="h-full">
              <div className="group flex h-full flex-col justify-between rounded-[var(--radius-panel)] border border-line bg-surface p-7 shadow-[0_2px_12px_-4px_oklch(0.22_0.012_260/0.06)] will-change-transform transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-accent/45 hover:shadow-[0_22px_44px_-20px_oklch(0.35_0.06_170/0.3)]">
                <div>
                  <span className={`inline-grid size-11 place-items-center rounded-[12px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-3 group-hover:scale-110 ${card.iconBg}`}>
                    <card.icon size={22} weight="duotone" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-[18px] font-semibold tracking-tight text-ink">{card.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-soft">{card.body}</p>
                </div>
                <p className="mt-6 text-[12.5px] font-semibold text-accent-strong">{card.tag}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Stagger stagger={0.04} delay={0.08} className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {badges.map((badge) => (
            <StaggerItem key={badge}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[13.5px] font-medium text-ink shadow-[0_1px_2px_oklch(0.22_0.012_260/0.04)] will-change-transform transition-[border-color,transform,box-shadow] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-accent/45 hover:shadow-[0_10px_22px_-12px_oklch(0.35_0.06_170/0.3)]">
                <Check size={14} weight="bold" className="shrink-0 text-accent" aria-hidden />
                {badge}
              </span>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.12} className="mt-10">
          <div className="grid gap-6 rounded-[var(--radius-panel)] bg-navy-soft p-6 md:grid-cols-2 md:gap-10 md:p-8">
            {notes.map((n) => (
              <div key={n.title} className="flex gap-4">
                <n.icon size={24} weight="duotone" className="mt-0.5 shrink-0 text-navy" aria-hidden />
                <div>
                  <h3 className="text-[16px] font-semibold text-ink">{n.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{n.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

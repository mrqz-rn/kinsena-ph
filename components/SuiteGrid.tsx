import {
  Bank,
  CalendarCheck,
  ClockCountdown,
  FilePdf,
  FileXls,
  FileText,
  Fingerprint,
  Gift,
  HandCoins,
  Receipt,
  ShieldCheck,
  SignOut,
  Table,
  UploadSimple,
  UsersThree,
  Wallet,
} from "@phosphor-icons/react/ssr";
import { Stagger, StaggerItem } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const modules = [
  { icon: Table, label: "Payroll Journal" },
  { icon: UploadSimple, label: "Biometric Upload" },
  { icon: ClockCountdown, label: "Daily Time Records" },
  { icon: CalendarCheck, label: "Shift Schedules" },
  { icon: FileXls, label: "BIR Alphalist" },
  { icon: FilePdf, label: "BIR Form 2316" },
  { icon: FileText, label: "BIR 1601-C" },
  { icon: Receipt, label: "Department Payslips" },
  { icon: Gift, label: "13th Month Pay" },
  { icon: SignOut, label: "Last Pay" },
  { icon: HandCoins, label: "SDSA & Loans" },
  { icon: Bank, label: "SSS, PhilHealth & Pag-IBIG" },
  { icon: Wallet, label: "Overtime & Night Diff" },
  { icon: UsersThree, label: "Employee Records" },
  { icon: ShieldCheck, label: "Role-Based Access" },
  { icon: Fingerprint, label: "Google Authenticator 2FA" },
];

export function SuiteGrid() {
  return (
    <section aria-label="Complete payroll suite" className="border-b border-line bg-canvas py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          label="Complete payroll suite"
          title="One platform. Every payroll workflow."
          description="Kinsena brings timekeeping, payroll computation, government filings and access controls together in one web app."
        />

        <Stagger stagger={0.03} className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map(({ icon: Icon, label }) => (
            <StaggerItem key={label}>
              <div className="group flex items-center gap-3 rounded-[var(--radius-panel)] border border-line bg-surface px-4 py-3.5 shadow-[0_1px_3px_oklch(0.22_0.012_260/0.04)] will-change-transform transition-[border-color,box-shadow,transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent/45 hover:bg-surface hover:shadow-[0_16px_32px_-16px_oklch(0.35_0.06_170/0.28)]">
                <Icon size={18} weight="duotone" className="shrink-0 text-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-115" aria-hidden />
                <span className="text-[14px] font-medium text-ink">{label}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

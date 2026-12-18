import type { Metadata } from "next";
import { PrimaryButton } from "@/components/Buttons";
import { Footer } from "@/components/Closing";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist on Kinsena.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto flex max-w-7xl flex-col items-start px-5 py-28 md:px-8 md:py-36">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-strong">404</p>
        <h1 className="mt-4 max-w-[18ch] text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          That page could not be found.
        </h1>
        <p className="mt-4 max-w-[46ch] text-[16.5px] leading-relaxed text-ink-soft">
          The link may be outdated or mistyped. Head back to the home page to see how Kinsena runs timekeeping, payroll and government reports.
        </p>
        <PrimaryButton href="/" className="mt-8">
          Back to home
        </PrimaryButton>
      </main>
      <Footer />
    </>
  );
}

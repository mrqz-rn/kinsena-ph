import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Footer } from "./Closing";
import { Nav } from "./Nav";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Effective date shown on both legal pages. Change it whenever either page changes. */
export const legalEffective = "December 17, 2026";

/**
 * The contact address for privacy and legal requests, from NEXT_PUBLIC_CONTACT_EMAIL.
 * Until that is set the pages show a highlighted placeholder, so a missing address is obvious.
 */
export function ContactEmail() {
  if (site.contactEmail) {
    return (
      <a href={`mailto:${site.contactEmail}`} className="font-medium text-accent-strong underline underline-offset-2">
        {site.contactEmail}
      </a>
    );
  }
  return <mark className="rounded bg-amber-100 px-1 text-ink">[contact email to be added]</mark>;
}

/** Shared layout for the Privacy Policy and Terms of Service: title, contents list, numbered sections. */
export function LegalPage({ title, intro, sections }: { title: string; intro: ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto max-w-7xl px-5 pb-24 pt-14 md:px-8 md:pt-20">
        <header className="max-w-3xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-strong">Legal</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-4 text-[15px] text-ink-faint">Effective {legalEffective}</p>
          <div className="mt-6 text-[16.5px] leading-relaxed text-ink-soft">{intro}</div>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[260px_1fr]">
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-faint">On this page</p>
            <ol className="mt-4 space-y-2 border-l border-line text-[14.5px]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-4 text-ink-soft hover:border-accent hover:text-ink">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div
            className="max-w-3xl text-[16px] leading-relaxed text-ink-soft
              [&_a]:text-accent-strong [&_li]:mt-2 [&_p+p]:mt-4 [&_p+ul]:mt-3 [&_strong]:font-medium [&_strong]:text-ink
              [&_ul]:list-disc [&_ul]:pl-5 [&_ul+p]:mt-4"
          >
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0">
                <h2 className="text-2xl font-semibold tracking-tight text-ink">
                  {i + 1}. {s.title}
                </h2>
                <div className="mt-4">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

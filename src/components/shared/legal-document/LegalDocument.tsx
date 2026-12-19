import Link from "next/link";

interface LegalTocItem {
  label: string;
  href: string;
}

interface LegalSubsection {
  title: string;
  body: string;
}

interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: readonly string[];
  intro?: string;
  listItems?: readonly string[];
  subsections?: readonly LegalSubsection[];
}

interface LegalDocumentProps {
  title: string;
  lastUpdated: string;
  tocLabel: string;
  toc: readonly LegalTocItem[];
  sections: readonly LegalSection[];
}

function LegalDocument({
  title,
  lastUpdated,
  tocLabel,
  toc,
  sections,
}: LegalDocumentProps) {
  return (
    <div className="bg-background px-2.5 pb-10">
      <header className="mx-auto flex max-w-[1600px] flex-col items-center gap-6 px-6 pt-16 pb-14 text-center md:pt-20 md:pb-16">
        <p className="inline-flex rounded-full border border-foreground/15 px-5 py-[9px] text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground">
          {lastUpdated}
        </p>
        <h1 className="font-display flex max-w-5xl flex-wrap justify-center gap-x-[33px] text-[3.25rem] leading-[0.9] font-normal tracking-[-0.02em] text-foreground sm:text-[5rem] lg:text-[7rem]">
          {title.split(" ").map((word) => (
            <span key={word}>{word}</span>
          ))}
        </h1>
        <nav
          className="flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3"
          aria-label={tocLabel}
        >
          {toc.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground/70 transition-colors duration-500 ease-decore hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <div className="mx-auto w-full max-w-[1600px] rounded-[32px] bg-secondary px-5 py-4 md:px-12 md:py-8">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="flex scroll-mt-28 flex-col gap-8 border-t border-foreground/15 py-12 first:border-t-0 md:flex-row md:gap-16"
          >
            <h2 className="font-display text-[2.5rem] leading-[1.05] font-normal tracking-[-0.02em] text-foreground md:w-[38%] md:shrink-0 md:text-[4rem]">
              <span className="mb-3 block font-sans text-[0.8125rem] font-semibold tracking-[0.04em]">
                {section.number}
              </span>
              {section.title}
            </h2>
            <div className="flex min-w-0 flex-1 flex-col gap-6 text-[1.125rem] leading-[1.6] text-foreground/75">
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.intro ? <p>{section.intro}</p> : null}
              {section.subsections?.map((subsection) => (
                <div key={subsection.title} className="flex flex-col gap-2">
                  <h3 className="text-base font-semibold tracking-[-0.02em] text-foreground">
                    {subsection.title}
                  </h3>
                  <p>{subsection.body}</p>
                </div>
              ))}
              {section.listItems ? (
                <ul className="flex flex-col gap-4">
                  {section.listItems.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-[0.7em] size-1 shrink-0 rounded-full bg-foreground"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

LegalDocument.displayName = "LegalDocument";

export { LegalDocument };
export type { LegalDocumentProps, LegalSection };

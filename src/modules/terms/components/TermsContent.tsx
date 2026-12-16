import type { ReactNode } from "react";

import Link from "next/link";

import {
  TERMS_HERO,
  TERMS_SECTIONS,
  TERMS_TOC,
} from "@/modules/terms/constants";

import { Typography } from "@/components/ui";

interface TermsSectionHeaderProps {
  number: string;
  title: string;
}

function TermsSectionHeader({ number, title }: TermsSectionHeaderProps) {
  return (
    <div className="flex w-full items-baseline gap-12">
      <Typography
        as="span"
        variant="headline1"
        className="font-extralight text-4xl leading-10 text-privacy-number"
      >
        {number}
      </Typography>
      <Typography
        as="h2"
        variant="headline3"
        className="font-light leading-8 text-cta-dark"
      >
        {title}
      </Typography>
    </div>
  );
}

interface TermsParagraphProps {
  children: ReactNode;
}

function TermsParagraph({ children }: TermsParagraphProps) {
  return (
    <Typography
      as="p"
      variant="body"
      className="font-light leading-8 text-contact-body"
    >
      {children}
    </Typography>
  );
}

interface TermsDashListProps {
  items: readonly string[];
}

function TermsDashList({ items }: TermsDashListProps) {
  return (
    <ul className="flex flex-col gap-6">
      {items.map((item) => (
        <li key={item} className="relative pl-6">
          <Typography
            as="span"
            variant="body"
            className="absolute left-0 top-4 -translate-y-1/2 font-light leading-8 text-privacy-dash"
            aria-hidden
          >
            —
          </Typography>
          <TermsParagraph>{item}</TermsParagraph>
        </li>
      ))}
    </ul>
  );
}

function TermsContent() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-24 px-6 py-32">
      <header className="flex flex-col items-center gap-6 text-center">
        <Typography
          as="h1"
          variant="headline1"
          className="font-extralight text-5xl leading-none tracking-tight text-cta-dark"
        >
          {TERMS_HERO.title}
        </Typography>
        <Typography
          as="p"
          variant="bodySmall"
          className="font-light uppercase tracking-wide text-privacy-muted"
        >
          {TERMS_HERO.lastUpdated}
        </Typography>
      </header>

      <nav
        className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
        aria-label="Terms of service sections"
      >
        {TERMS_TOC.map((item) => (
          <Typography
            key={item.href}
            asChild
            variant="bodySmallMedium"
            className="text-contact-body transition-colors hover:text-primary"
          >
            <Link href={item.href}>{item.label}</Link>
          </Typography>
        ))}
      </nav>

      <div className="flex flex-col gap-32">
        {TERMS_SECTIONS.map((section, index) => (
          <div key={section.id} className="contents">
            {index > 0 ? (
              <div
                className="h-px w-full border-t border-privacy-separator"
                aria-hidden
              />
            ) : null}

            <section
              id={section.id}
              className="flex scroll-mt-28 flex-col items-end gap-8"
            >
              <TermsSectionHeader
                number={section.number}
                title={section.title}
              />

              <div className="flex w-full max-w-[632px] flex-col gap-6">
                {"paragraphs" in section && section.paragraphs
                  ? section.paragraphs.map((paragraph) => (
                      <TermsParagraph key={paragraph}>
                        {paragraph}
                      </TermsParagraph>
                    ))
                  : null}

                {"intro" in section && section.intro ? (
                  <>
                    <TermsParagraph>{section.intro}</TermsParagraph>
                    {"listItems" in section && section.listItems ? (
                      <TermsDashList items={section.listItems} />
                    ) : null}
                  </>
                ) : null}
              </div>
            </section>
          </div>
        ))}
      </div>
    </div>
  );
}

TermsContent.displayName = "TermsContent";

export { TermsContent };

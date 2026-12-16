import type { ReactNode } from "react";

import Link from "next/link";

import {
  PRIVACY_HERO,
  PRIVACY_SECTIONS,
  PRIVACY_TOC,
} from "@/modules/privacy/constants";

import { Typography } from "@/components/ui";

interface PrivacySectionHeaderProps {
  number: string;
  title: string;
}

function PrivacySectionHeader({ number, title }: PrivacySectionHeaderProps) {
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

interface PrivacyParagraphProps {
  children: ReactNode;
  muted?: boolean;
}

function PrivacyParagraph({ children, muted = false }: PrivacyParagraphProps) {
  return (
    <Typography
      as="p"
      variant="body"
      className={
        muted
          ? "font-light leading-8 text-privacy-muted-soft"
          : "font-light leading-8 text-contact-body"
      }
    >
      {children}
    </Typography>
  );
}

interface PrivacyDashListProps {
  items: readonly string[];
}

function PrivacyDashList({ items }: PrivacyDashListProps) {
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
          <PrivacyParagraph>{item}</PrivacyParagraph>
        </li>
      ))}
    </ul>
  );
}

function PrivacyContent() {
  const [introduction, informationWeCollect, howWeUseInformation] =
    PRIVACY_SECTIONS;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-24 px-6 py-32">
      <header className="flex flex-col items-center gap-6 text-center">
        <Typography
          as="h1"
          variant="headline1"
          className="font-extralight text-5xl leading-none tracking-tight text-cta-dark"
        >
          {PRIVACY_HERO.title}
        </Typography>
        <Typography
          as="p"
          variant="bodySmall"
          className="font-light uppercase tracking-wide text-privacy-muted"
        >
          {PRIVACY_HERO.lastUpdated}
        </Typography>
      </header>

      <nav
        className="flex flex-wrap items-center justify-center gap-8"
        aria-label="Privacy policy sections"
      >
        {PRIVACY_TOC.map((item) => (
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
        <section
          id={introduction.id}
          className="flex scroll-mt-28 flex-col items-end gap-8"
        >
          <PrivacySectionHeader
            number={introduction.number}
            title={introduction.title}
          />
          <div className="flex w-full max-w-[632px] flex-col gap-6">
            {introduction.paragraphs.map((paragraph) => (
              <PrivacyParagraph key={paragraph}>{paragraph}</PrivacyParagraph>
            ))}
          </div>
        </section>

        <div
          className="h-px w-full border-t border-privacy-separator"
          aria-hidden
        />

        <section
          id={informationWeCollect.id}
          className="flex scroll-mt-28 flex-col items-end gap-8"
        >
          <PrivacySectionHeader
            number={informationWeCollect.number}
            title={informationWeCollect.title}
          />
          <div className="flex w-full max-w-[632px] flex-col gap-12">
            <PrivacyParagraph>{informationWeCollect.intro}</PrivacyParagraph>
            <div className="flex flex-col gap-12">
              {informationWeCollect.subsections?.map((subsection) => (
                <div key={subsection.title} className="flex flex-col gap-3">
                  <Typography
                    as="h3"
                    variant="subtitle1"
                    className="font-medium leading-7 text-cta-dark"
                  >
                    {subsection.title}
                  </Typography>
                  <PrivacyParagraph muted>{subsection.body}</PrivacyParagraph>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div
          className="h-px w-full border-t border-privacy-separator"
          aria-hidden
        />

        <section
          id={howWeUseInformation.id}
          className="flex scroll-mt-28 flex-col items-end gap-8"
        >
          <PrivacySectionHeader
            number={howWeUseInformation.number}
            title={howWeUseInformation.title}
          />
          <div className="flex w-full max-w-[632px] flex-col gap-8">
            <PrivacyParagraph>{howWeUseInformation.intro}</PrivacyParagraph>
            {howWeUseInformation.listItems ? (
              <PrivacyDashList items={howWeUseInformation.listItems} />
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}

PrivacyContent.displayName = "PrivacyContent";

export { PrivacyContent };

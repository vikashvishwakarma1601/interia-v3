import {
  HOMEPAGE_FAQ_ITEMS,
  HOMEPAGE_SECTION_IDS,
} from "@/modules/homepage/data/HomepageConstants";

import { Accordion } from "@/components/shared/accordion/accordion";

function FaqSection() {
  return (
    <section
      id={HOMEPAGE_SECTION_IDS.faq}
      className="scroll-mt-28 bg-atelier-warm px-6 py-24 lg:px-12"
    >
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-10 text-center text-3xl font-bold tracking-tight text-atelier-ink lg:text-4xl">
          Frequently Asked Questions
        </h2>
        <Accordion
          items={HOMEPAGE_FAQ_ITEMS}
          itemClassName="border-atelier-border bg-white"
          contentTextClassName="text-atelier-body"
        />
      </div>
    </section>
  );
}

FaqSection.displayName = "FaqSection";

export { FaqSection };

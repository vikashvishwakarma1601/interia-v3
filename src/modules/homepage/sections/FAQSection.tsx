import {
  HOMEPAGE_FAQ_ITEMS,
  HOMEPAGE_SECTION_IDS,
} from "@/modules/homepage/data/HomepageConstants";

import { Accordion } from "@/components/shared/accordion/accordion";
import { SplitLink } from "@/components/shared/split-link/SplitLink";

function FaqSection() {
  return (
    <section
      id={HOMEPAGE_SECTION_IDS.faq}
      className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-12 lg:py-28"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-start gap-12 lg:flex-row lg:gap-12">
        <div className="flex w-full flex-col items-start gap-6 lg:min-w-[560px] lg:flex-1">
          <p className="inline-flex rounded-full border border-foreground/15 px-5 py-[9px] text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground">
            Good to Know
          </p>
          <h2 className="font-display flex flex-wrap gap-x-[33px] text-[2.75rem] leading-[1.05] font-normal tracking-[-0.02em] text-foreground md:text-[4rem] lg:text-[5rem]">
            <span>Common</span>
            <span>Questions</span>
          </h2>
          <div className="flex w-full max-w-[460px] flex-col items-start gap-8">
            <p className="text-base leading-[1.6] text-foreground">
              Quick answers about our process, timelines and pricing, so you
              can start your project with confidence.
            </p>
            <SplitLink href="/contact-support" label="Ask a Question" />
          </div>
        </div>
        <div className="w-full min-w-0 lg:min-w-[360px] lg:flex-1">
          <Accordion items={HOMEPAGE_FAQ_ITEMS} />
        </div>
      </div>
    </section>
  );
}

FaqSection.displayName = "FaqSection";

export { FaqSection };

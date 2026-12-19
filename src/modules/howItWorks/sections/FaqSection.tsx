"use client";

import { faqHomeowner, faqProfessional } from "@/modules/howItWorks/constants";
import type { HowItWorksAudience } from "@/modules/howItWorks/components/how-it-works-audience-toggle/HowItWorksAudienceToggle";

import { Accordion } from "@/components/shared/accordion/accordion";

interface FaqSectionProps {
  audience: HowItWorksAudience;
}

function FaqSection({ audience }: FaqSectionProps) {
  const items = audience === "professionals" ? faqProfessional : faqHomeowner;
  const title =
    audience === "professionals"
      ? "Professional FAQ"
      : "Frequently Asked Questions";

  return (
    <section
      id="how-it-works-faq"
      className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-12 lg:py-32"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12 lg:gap-16">
        <h2
          id="faq-heading"
          className="font-display text-[2.5rem] leading-[0.95] font-normal tracking-[-0.02em] md:text-[3.5rem] lg:col-span-4"
        >
          {title}
        </h2>
        <div className="lg:col-span-8">
          <Accordion key={audience} items={items} />
        </div>
      </div>
    </section>
  );
}

FaqSection.displayName = "FaqSection";

export { FaqSection };

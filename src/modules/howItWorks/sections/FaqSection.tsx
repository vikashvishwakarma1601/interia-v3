"use client";

import * as React from "react";

import { faqHomeowner, faqProfessional } from "@/mocks/how-it-works";
import type { HowItWorksAudience } from "@/modules/howItWorks/components/how-it-works-audience-toggle/HowItWorksAudienceToggle";

import { Accordion } from "@/components/shared/accordion/accordion";
import { Typography } from "@/components/ui";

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
      className="mx-auto w-full max-w-3xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8"
      aria-labelledby="faq-heading"
    >
      <Typography
        id="faq-heading"
        as="h2"
        variant="headline2"
        align="center"
        className="mb-10 font-extralight text-slate-900 md:text-3xl md:leading-9"
      >
        {title}
      </Typography>
      <Accordion
        items={items}
        itemClassName="border border-primary/10 bg-white shadow-sm data-[state=open]:shadow-md"
        contentTextClassName="text-slate-600"
      />
    </section>
  );
}

FaqSection.displayName = "FaqSection";

export { FaqSection };

"use client";

import * as React from "react";

import { ctaHomeowner, ctaProfessional } from "@/modules/howItWorks/constants";
import type { HowItWorksAudience } from "@/modules/howItWorks/components/how-it-works-audience-toggle/HowItWorksAudienceToggle";

import { SplitLink } from "@/components/shared/split-link/SplitLink";

interface CTASectionProps {
  audience: HowItWorksAudience;
}

function CTASection({ audience }: CTASectionProps) {
  const copy = audience === "professionals" ? ctaProfessional : ctaHomeowner;

  return (
    <section
      id="how-it-works-cta"
      className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-10 sm:px-6 lg:px-8 xl:px-20"
      aria-labelledby="cta-heading"
    >
      <div className="rounded-[32px] bg-secondary px-6 py-16 text-center sm:px-16 lg:px-32 lg:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-8">
          <h2
            id="cta-heading"
            className="font-display text-[2.5rem] leading-[0.95] font-normal tracking-[-0.02em] text-foreground md:text-[3.5rem]"
          >
            {copy.titleLines.map((line, i) => (
              <React.Fragment key={`${line}-${i}`}>
                {i > 0 ? <br /> : null}
                {line}
              </React.Fragment>
            ))}
          </h2>
          <p className="max-w-xl text-base leading-[1.6] text-foreground/75">
            {copy.description}
          </p>
          <SplitLink href={copy.button.href} label={copy.button.label} />
        </div>
      </div>
    </section>
  );
}

CTASection.displayName = "CTASection";

export { CTASection };

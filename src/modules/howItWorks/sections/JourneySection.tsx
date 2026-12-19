"use client";

import * as React from "react";

import { journeySteps } from "@/modules/howItWorks/constants";
import { HowItWorksJourneyRow } from "@/modules/howItWorks/components/how-it-works-journey-row/HowItWorksJourneyRow";

function JourneySection() {
  return (
    <section
      id="how-it-works-journey"
      className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-4 py-16 sm:px-6 lg:gap-32 lg:px-8 lg:py-24 xl:px-20"
      aria-labelledby="journey-heading"
    >
      <h2 id="journey-heading" className="sr-only">
        The journey
      </h2>
      {journeySteps.map((step) => (
        <HowItWorksJourneyRow
          key={step.id}
          id={step.id}
          stepLabel={step.stepLabel}
          phase={step.phase}
          title={step.title}
          body={step.body}
          imageSrc={step.imageSrc}
          imageAlt={step.imageAlt}
          imageSide={step.imageSide}
          callout={"callout" in step ? step.callout : undefined}
          bullets={"bullets" in step ? step.bullets : undefined}
          featureCards={
            "featureCards" in step && step.featureCards
              ? [step.featureCards[0], step.featureCards[1]]
              : undefined
          }
        />
      ))}
    </section>
  );
}

JourneySection.displayName = "JourneySection";

export { JourneySection };

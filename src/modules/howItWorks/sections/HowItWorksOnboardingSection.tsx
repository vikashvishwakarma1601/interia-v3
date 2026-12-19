"use client";

import * as React from "react";

import {
  onboardingHomeSteps,
  onboardingProSteps,
} from "@/modules/howItWorks/constants";
import type { HowItWorksAudience } from "@/modules/howItWorks/components/how-it-works-audience-toggle/HowItWorksAudienceToggle";

import { Typography } from "@/components/ui";

interface HowItWorksOnboardingSectionProps {
  audience: HowItWorksAudience;
}

function HowItWorksOnboardingSection({
  audience,
}: HowItWorksOnboardingSectionProps) {
  const steps =
    audience === "professionals" ? onboardingProSteps : onboardingHomeSteps;
  const subtitle =
    audience === "professionals"
      ? "Our application process ensures the highest quality standards for our clients."
      : "A simple path from inspiration to installation—with support at every milestone.";

  return (
    <section
      id="how-it-works-onboarding"
      className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6 lg:px-8 xl:px-20"
      aria-labelledby="onboarding-heading"
    >
      <div className="rounded-3xl bg-primary/5 px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 text-center">
          <Typography
            id="onboarding-heading"
            as="h2"
            variant="headline2"
            className="font-normal text-foreground md:text-3xl md:leading-9"
          >
            How to Get Started
          </Typography>
          <Typography
            variant="body"
            color="muted"
            className="font-normal text-muted-foreground"
          >
            {subtitle}
          </Typography>
        </div>
        <div
          className={`mt-10 grid gap-8 sm:grid-cols-2 ${
            audience === "professionals" ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {steps.map((step) => (
            <div
              key={step.n}
              id={`getting-started-step-${step.n}`}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="relative flex size-16 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/30">
                <Typography
                  as="span"
                  variant="headline3"
                  className="font-normal text-primary-foreground"
                >
                  {step.n}
                </Typography>
              </div>
              <Typography
                as="h3"
                variant="subtitle1"
                className="font-normal text-foreground"
              >
                {step.title}
              </Typography>
              <Typography
                variant="bodySmall"
                color="muted"
                className="max-w-xs font-normal text-muted-foreground"
              >
                {step.body}
              </Typography>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

HowItWorksOnboardingSection.displayName = "HowItWorksOnboardingSection";

export { HowItWorksOnboardingSection };

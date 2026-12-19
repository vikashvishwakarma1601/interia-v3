"use client";

import * as React from "react";

import {
  HERO_WORKSPACE_IMAGE,
  homeownerHero,
  professionalHero,
} from "@/modules/howItWorks/constants";
import type { HowItWorksAudience } from "@/modules/howItWorks/components/how-it-works-audience-toggle/HowItWorksAudienceToggle";
import { HowItWorksAudienceToggle } from "@/modules/howItWorks/components/how-it-works-audience-toggle/HowItWorksAudienceToggle";
import { ComparisonSection } from "@/modules/howItWorks/sections/ComparisonSection";
import { CTASection } from "@/modules/howItWorks/sections/CTASection";
import { FaqSection } from "@/modules/howItWorks/sections/FaqSection";
import { HeroSection } from "@/modules/howItWorks/sections/HeroSection";
import { HowItWorksOnboardingSection } from "@/modules/howItWorks/sections/HowItWorksOnboardingSection";
import { JourneySection } from "@/modules/howItWorks/sections/JourneySection";

import { Navbar } from "@/components/shared";

export default function HowItWorks() {
  const [audience, setAudience] =
    React.useState<HowItWorksAudience>("homeowners");

  const hero = audience === "professionals" ? professionalHero : homeownerHero;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar activeLink="/how-it-works" />
      <HowItWorksAudienceToggle value={audience} onChange={setAudience} />

      <HeroSection hero={hero} workspaceImageSrc={HERO_WORKSPACE_IMAGE} />

      <JourneySection />

      <HowItWorksOnboardingSection audience={audience} />

      {audience === "professionals" ? <ComparisonSection /> : null}

      <FaqSection audience={audience} />

      <CTASection audience={audience} />
    </div>
  );
}

HowItWorks.displayName = "HowItWorks";

"use client";

import { HomepageShell } from "@/modules/homepage/HomepageShell";
import BeforeAfterComparison from "@/modules/homepage/sections/BeforeAfterComparison";
import { FaqSection } from "@/modules/homepage/sections/FAQSection";
import { ForProfessionalsSection } from "@/modules/homepage/sections/ForProfessionalsSection";
import { HeroSection } from "@/modules/homepage/sections/HeroSection";
import { JourneySection } from "@/modules/homepage/sections/JourneySection";
import { MatcherSection } from "@/modules/homepage/sections/MatcherSection";
import { ServiceCategoriesSection } from "@/modules/homepage/sections/ServiceCategoriesSection";
import { SocialProofSection } from "@/modules/homepage/sections/SocialProofSection";

function Homepage() {
  return (
    <HomepageShell>
      <HeroSection />
      <ServiceCategoriesSection />
      <JourneySection />
      <BeforeAfterComparison />
      <ForProfessionalsSection />
      <MatcherSection />
      <SocialProofSection />
      <FaqSection />
    </HomepageShell>
  );
}

Homepage.displayName = "Homepage";

export { Homepage };

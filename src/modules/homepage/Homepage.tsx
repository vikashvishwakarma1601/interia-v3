"use client";

import { HomepageShell } from "@/modules/homepage/HomepageShell";
import BeforeAfterComparison from "@/modules/homepage/sections/BeforeAfterComparison";
import { FaqSection } from "@/modules/homepage/sections/FAQSection";
import { ForProfessionalsSection } from "@/modules/homepage/sections/ForProfessionalsSection";
import { HeroSection } from "@/modules/homepage/sections/HeroSection";
import { HomepageMarquee } from "@/modules/homepage/sections/HomepageMarquee";
import { JourneySection } from "@/modules/homepage/sections/JourneySection";
import { MatcherSection } from "@/modules/homepage/sections/MatcherSection";
import { OurServicesSection } from "@/modules/homepage/sections/OurServicesSection";
import { ServiceCategoriesSection } from "@/modules/homepage/sections/ServiceCategoriesSection";
import { SocialProofSection } from "@/modules/homepage/sections/SocialProofSection";

function Homepage() {
  return (
    <HomepageShell>
      <HeroSection />
      <HomepageMarquee />
      <ForProfessionalsSection />
      <ServiceCategoriesSection />
      <BeforeAfterComparison />
      <SocialProofSection />
      <OurServicesSection />
      <JourneySection />
      <FaqSection />
      {/* <MatcherSection /> */}
    </HomepageShell>
  );
}

Homepage.displayName = "Homepage";

export { Homepage };

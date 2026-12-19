"use client";

import { ProfessionalHeader } from "@/modules/professional/components/ProfessionalHeader";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioProfileForm } from "@/modules/professional/components/StudioProfileForm";
import { PROFESSIONAL_PAGE_COPY } from "@/modules/professional/constants";

function ProfessionalSettings() {
  return (
    <>
      <ProfessionalHeader
        title={PROFESSIONAL_PAGE_COPY.settings.title}
        subtitle={PROFESSIONAL_PAGE_COPY.settings.subtitle}
      />
      <main className="flex flex-1 flex-col gap-5">
        <StudioCard as="section" className="max-w-xl p-5 md:p-6">
          <StudioProfileForm />
        </StudioCard>
      </main>
    </>
  );
}

ProfessionalSettings.displayName = "ProfessionalSettings";

export default ProfessionalSettings;

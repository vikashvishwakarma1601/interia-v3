"use client";

import { PROFESSIONAL_DASHBOARD_MILESTONES } from "@/mocks/professional";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioMilestoneRow } from "@/modules/professional/components/StudioMilestoneRow";
import { StudioSectionHeading } from "@/modules/professional/components/StudioSectionHeading";
import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import { PROFESSIONAL_SECTION_COPY } from "@/modules/professional/constants";

function ProfessionalRequestList() {
  const { searchQuery } = useProfessional();
  const query = searchQuery.trim().toLowerCase();
  const items = PROFESSIONAL_DASHBOARD_MILESTONES.filter((item) => {
    if (!query) return true;
    return (
      item.title.toLowerCase().includes(query) ||
      item.client.toLowerCase().includes(query) ||
      item.detail.toLowerCase().includes(query)
    );
  });

  return (
    <StudioCard
      id="milestones-section"
      className="flex flex-col gap-4 p-5 md:p-6 lg:col-span-7"
    >
      <StudioSectionHeading
        title={PROFESSIONAL_SECTION_COPY.requestList}
        action={
          <span className="font-sans text-xs leading-4 text-muted-foreground">
            {PROFESSIONAL_SECTION_COPY.requestAction}
          </span>
        }
      />

      <div className="flex flex-col divide-y divide-outline-variant/70">
        {items.map((item) => (
          <StudioMilestoneRow key={item.id} item={item} />
        ))}
      </div>
    </StudioCard>
  );
}

ProfessionalRequestList.displayName = "ProfessionalRequestList";

export { ProfessionalRequestList };

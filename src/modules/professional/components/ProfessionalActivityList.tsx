"use client";

import { PROFESSIONAL_DASHBOARD_BRIEFS } from "@/mocks/professional";
import { StudioBriefRow } from "@/modules/professional/components/StudioBriefRow";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioSectionHeading } from "@/modules/professional/components/StudioSectionHeading";
import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import { PROFESSIONAL_SECTION_COPY } from "@/modules/professional/constants";
import { Button } from "@/components/ui";

interface ProfessionalActivityListProps {
  onSubmitQuote: () => void;
}

function ProfessionalActivityList({
  onSubmitQuote,
}: ProfessionalActivityListProps) {
  const { searchQuery } = useProfessional();
  const query = searchQuery.trim().toLowerCase();
  const briefs = PROFESSIONAL_DASHBOARD_BRIEFS.filter((brief) => {
    if (!query) return true;
    return (
      brief.title.toLowerCase().includes(query) ||
      brief.meta.toLowerCase().includes(query)
    );
  });

  return (
    <StudioCard
      id="enquiries-section"
      className="flex flex-col gap-4 p-5 md:p-6 lg:col-span-5"
    >
      <StudioSectionHeading
        title={PROFESSIONAL_SECTION_COPY.activityList}
        truncate
        action={
          <Button
            variant="plain"
            id="open-new-proposal-btn"
            type="button"
            onClick={onSubmitQuote}
            className="shrink-0 font-sans text-xs leading-4 text-muted-foreground hover:text-foreground"
          >
            {PROFESSIONAL_SECTION_COPY.activityAction}
          </Button>
        }
      />

      <div
        id="briefs-list"
        className="flex flex-col divide-y divide-outline-variant/70"
      >
        {briefs.map((brief) => (
          <StudioBriefRow key={brief.id} brief={brief} />
        ))}
      </div>
    </StudioCard>
  );
}

ProfessionalActivityList.displayName = "ProfessionalActivityList";

export { ProfessionalActivityList };

"use client";

import { cn } from "@/lib/utils";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import {
  PROFESSIONAL_BRIEF_FILTERS,
  PROFESSIONAL_SECTION_COPY,
} from "@/modules/professional/constants";
import type { ProfessionalBriefFilter } from "@/modules/professional/types";
import { Button } from "@/components/ui";

interface StudioBriefFilterBarProps {
  value: ProfessionalBriefFilter;
  counts: Record<ProfessionalBriefFilter, number>;
  onChange: (value: ProfessionalBriefFilter) => void;
  onDraftProposal: () => void;
}

function StudioBriefFilterBar({
  value,
  counts,
  onChange,
  onDraftProposal,
}: StudioBriefFilterBarProps) {
  return (
    <section
      aria-label={PROFESSIONAL_SECTION_COPY.briefFiltersAriaLabel}
      className="flex flex-wrap items-center justify-between gap-3"
    >
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label={PROFESSIONAL_SECTION_COPY.briefStatusAriaLabel}
      >
        {PROFESSIONAL_BRIEF_FILTERS.map((filter) => {
          const selected = value === filter.id;
          return (
            <Button
              variant="plain"
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onChange(filter.id)}
              className={cn(
                "rounded-full px-4 py-2 font-sans text-xs leading-4 font-medium tracking-[0.2px] tabular-nums",
                selected
                  ? "bg-primary text-primary-foreground"
                  : "border border-outline-variant/60 bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {filter.label} ({counts[filter.id]})
            </Button>
          );
        })}
      </div>

      <Button
        variant="plain"
        id="open-quote-modal-top"
        type="button"
        onClick={onDraftProposal}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-primary-foreground hover:bg-primary-hover"
      >
        <StudioMaterialIcon name="add" className="text-[18px]" />
        {PROFESSIONAL_SECTION_COPY.draftProposal}
      </Button>
    </section>
  );
}

StudioBriefFilterBar.displayName = "StudioBriefFilterBar";

export { StudioBriefFilterBar };

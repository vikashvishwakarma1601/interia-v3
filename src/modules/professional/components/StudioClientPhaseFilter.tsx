"use client";

import { cn } from "@/lib/utils";
import {
  PROFESSIONAL_COMMISSION_FILTERS,
  PROFESSIONAL_SECTION_COPY,
} from "@/modules/professional/constants";
import type { ProfessionalCommissionFilter } from "@/modules/professional/types";
import { Button } from "@/components/ui";

interface StudioClientPhaseFilterProps {
  value: ProfessionalCommissionFilter;
  onChange: (value: ProfessionalCommissionFilter) => void;
}

function StudioClientPhaseFilter({
  value,
  onChange,
}: StudioClientPhaseFilterProps) {
  return (
    <div
      role="group"
      aria-label={PROFESSIONAL_SECTION_COPY.commissionPhaseAriaLabel}
      className="flex flex-wrap items-center gap-2"
    >
      {PROFESSIONAL_COMMISSION_FILTERS.map((filter) => {
        const selected = value === filter.id;
        return (
          <Button
            variant="plain"
            key={filter.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(filter.id)}
            className={cn(
              "rounded-full px-3.5 py-1.5 font-sans text-xs leading-[14px] font-medium tracking-[0.2px]",
              selected
                ? "bg-primary text-primary-foreground"
                : "bg-surface-container text-muted-foreground",
            )}
          >
            {filter.label}
          </Button>
        );
      })}
    </div>
  );
}

StudioClientPhaseFilter.displayName = "StudioClientPhaseFilter";

export { StudioClientPhaseFilter };

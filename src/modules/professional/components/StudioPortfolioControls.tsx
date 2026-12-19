"use client";

import { cn } from "@/lib/utils";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import {
  PROFESSIONAL_PORTFOLIO_FILTERS,
  PROFESSIONAL_PORTFOLIO_SORT_OPTIONS,
  PROFESSIONAL_SECTION_COPY,
} from "@/modules/professional/constants";
import type {
  ProfessionalPortfolioFilter,
  ProfessionalPortfolioSort,
} from "@/modules/professional/types";
import { Button, Select } from "@/components/ui";

interface StudioPortfolioControlsProps {
  filter: ProfessionalPortfolioFilter;
  sort: ProfessionalPortfolioSort;
  counts: Record<ProfessionalPortfolioFilter, number>;
  onFilterChange: (value: ProfessionalPortfolioFilter) => void;
  onSortChange: (value: ProfessionalPortfolioSort) => void;
  onUpload: () => void;
}

function StudioPortfolioControls({
  filter,
  sort,
  counts,
  onFilterChange,
  onSortChange,
  onUpload,
}: StudioPortfolioControlsProps) {
  return (
    <section
      aria-label={PROFESSIONAL_SECTION_COPY.portfolioControlsAriaLabel}
      className="flex flex-wrap items-center justify-between gap-3"
    >
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label={PROFESSIONAL_SECTION_COPY.portfolioFilterAriaLabel}
      >
        {PROFESSIONAL_PORTFOLIO_FILTERS.map((item) => {
          const selected = filter === item.id;
          return (
            <Button
              variant="plain"
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onFilterChange(item.id)}
              className={cn(
                "rounded-full px-4 py-2 font-sans text-xs leading-4 font-medium tracking-[0.2px] tabular-nums",
                selected
                  ? "bg-primary text-primary-foreground"
                  : "border border-outline-variant/60 bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label} ({counts[item.id]})
            </Button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Select
          aria-label={PROFESSIONAL_SECTION_COPY.portfolioSortAriaLabel}
          value={sort}
          onValueChange={(value) =>
            onSortChange(value as ProfessionalPortfolioSort)
          }
          options={PROFESSIONAL_PORTFOLIO_SORT_OPTIONS.map((option) => ({
            value: option.id,
            label: option.label,
          }))}
          triggerClassName="h-auto min-h-0 rounded-full border border-outline-variant bg-card py-2 pr-8 pl-4 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground hover:bg-card focus:border-primary"
        />
        <Button
          variant="plain"
          type="button"
          onClick={onUpload}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-primary-foreground hover:bg-primary-hover"
        >
          <StudioMaterialIcon name="upload" className="text-[18px]" />
          <span>{PROFESSIONAL_SECTION_COPY.uploadPortfolio}</span>
        </Button>
      </div>
    </section>
  );
}

StudioPortfolioControls.displayName = "StudioPortfolioControls";

export { StudioPortfolioControls };

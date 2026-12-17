"use client";

import * as React from "react";

import {
  Buildings,
  CurrencyInr,
  MapPin,
  Star,
} from "@phosphor-icons/react";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import {
  LOCATION_OPTIONS,
  PROJECT_TYPE_OPTIONS,
  SORT_OPTIONS,
} from "@/mocks/designer-listing";
import {
  BUDGET_PRESET_RANGES,
  budgetPresetFromRange,
  type BudgetPreset,
} from "@/modules/designer/designerListing/lib/utils";
import type {
  DesignerListingFilters,
  DesignerListingSortValue,
} from "@/modules/designer/designerListing/types/DesignerListingFilters";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Select, Typography } from "@/components/ui";

const BUDGET_OPTIONS: { value: BudgetPreset; label: string }[] = [
  { value: "all", label: "Any Budget" },
  { value: "under-25", label: "Under ₹25,000" },
  { value: "15-45", label: "₹15,000 – ₹45,000" },
  { value: "45-plus", label: "₹45,000+" },
];

const RATING_OPTIONS = [
  { value: "0", label: "Any Rating" },
  { value: "4.5", label: "4.5+ Stars" },
  { value: "4.8", label: "4.8+ Stars" },
] as const;

const PROJECT_OPTIONS = [
  { value: "all", label: "All Projects" },
  ...PROJECT_TYPE_OPTIONS,
];

interface DesignerListingFilterBarProps {
  filters: DesignerListingFilters;
  totalResults: number;
  onFiltersChange: (filters: Partial<DesignerListingFilters>) => void;
  onResetFilters: () => void;
  className?: string;
}

function DesignerListingFilterBar({
  filters,
  totalResults,
  onFiltersChange,
  onResetFilters,
  className,
}: DesignerListingFilterBarProps) {
  const resultsLabel =
    totalResults === 1
      ? "1 Designer Found"
      : `${totalResults} Designers Found`;

  return (
    <section
      aria-label="Filter and sort designers"
      className={cn(
        "flex w-full min-w-0 max-w-full flex-col gap-4 border-y border-border py-4 lg:flex-row lg:items-center lg:justify-between",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <FilterPill
          id="filter-location"
          label="Location"
          icon={MapPin}
          value={filters.location}
          options={LOCATION_OPTIONS}
          onChange={(location) => onFiltersChange({ location })}
        />
        <FilterPill
          id="filter-project"
          label="Project type"
          icon={Buildings}
          value={filters.projectTypes[0] ?? "all"}
          options={PROJECT_OPTIONS}
          onChange={(projectType) =>
            onFiltersChange({
              projectTypes: projectType === "all" ? [] : [projectType],
            })
          }
        />
        <FilterPill
          id="filter-budget"
          label="Budget range"
          icon={CurrencyInr}
          value={budgetPresetFromRange(filters.budget)}
          options={BUDGET_OPTIONS}
          onChange={(preset) =>
            onFiltersChange({
              budget: [
                ...BUDGET_PRESET_RANGES[preset as BudgetPreset],
              ] as [number, number],
            })
          }
          selectClassName="tabular-nums"
        />
        <FilterPill
          id="filter-rating"
          label="Minimum rating"
          icon={Star}
          iconWeight="fill"
          value={String(filters.minimumRating)}
          options={RATING_OPTIONS}
          onChange={(rating) =>
            onFiltersChange({ minimumRating: Number(rating) })
          }
          selectClassName="tabular-nums"
        />
        <Button
          type="button"
          variant="link"
          size="sm"
          onClick={onResetFilters}
          className="h-auto px-3 text-xs text-muted-foreground hover:text-foreground"
        >
          Reset
        </Button>
      </div>

      <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 lg:w-auto lg:justify-end lg:gap-5">
        <Typography
          as="p"
          variant="headline3"
          className="text-[1.625rem] leading-8 font-normal text-foreground tabular-nums"
        >
          {resultsLabel}
        </Typography>

        <div className="inline-flex items-center gap-2">
          <Typography
            as="span"
            variant="bodySmall"
            className="text-[13px] text-muted-foreground"
          >
            Sort by:
          </Typography>
          <FilterPill
            id="sort-select"
            label="Sort designers"
            value={filters.sort}
            options={SORT_OPTIONS}
            onChange={(sort) =>
              onFiltersChange({ sort: sort as DesignerListingSortValue })
            }
            selectClassName="font-semibold tracking-[0.05em] uppercase"
          />
        </div>
      </div>
    </section>
  );
}

function FilterPill({
  id,
  label,
  icon,
  iconWeight = "regular",
  value,
  options,
  onChange,
  selectClassName,
}: {
  id: string;
  label: string;
  icon?: PhosphorIcon;
  iconWeight?: "regular" | "fill";
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
  selectClassName?: string;
}) {
  return (
    <Select
      id={id}
      label={label}
      labelClassName="sr-only"
      value={value}
      onValueChange={onChange}
      options={options.map((option) => ({
        value: option.value,
        label: option.label,
      }))}
      leadingIcon={
        icon ? (
          <Icon
            icon={icon}
            size="sm"
            weight={iconWeight}
            className="text-muted-foreground"
          />
        ) : undefined
      }
      triggerClassName={cn(
        "h-9 w-auto rounded-full border border-border bg-card text-[13px] font-normal shadow-none",
        icon ? "pr-3 pl-10" : "px-4",
        "hover:border-border hover:bg-card hover:shadow-none",
        "focus:border-foreground focus:bg-card",
        "data-[state=open]:border-foreground data-[state=open]:bg-card data-[state=open]:shadow-none",
        selectClassName,
      )}
    />
  );
}

DesignerListingFilterBar.displayName = "DesignerListingFilterBar";

export { DesignerListingFilterBar };

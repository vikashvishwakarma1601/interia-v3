"use client";

import * as React from "react";

import { X } from "@/icons/phosphor";

import { cn } from "@/lib/utils";
import {
  DESIGN_STYLE_OPTIONS,
  LOCATION_OPTIONS,
  PROJECT_TYPE_OPTIONS,
} from "@/modules/designer/designerListing/constants";
import {
  BUDGET_MAX,
  BUDGET_MIN,
  formatBudgetLabel,
} from "@/modules/designer/designerListing/lib/utils";
import type { DesignerListingFilters } from "@/modules/designer/designerListing/types/DesignerListingFilters";

import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

interface DesignerActiveFilterChipsProps {
  filters: DesignerListingFilters;
  onRemoveProjectType: (projectType: string) => void;
  onRemoveStyle: (style: string) => void;
  onClearBudget: () => void;
  onClearLocation: () => void;
  onClearRating: () => void;
  onClearAll: () => void;
  className?: string;
}

function DesignerActiveFilterChips({
  filters,
  onRemoveProjectType,
  onRemoveStyle,
  onClearBudget,
  onClearLocation,
  onClearRating,
  onClearAll,
  className,
}: DesignerActiveFilterChipsProps) {
  const chips = buildActiveChips({
    filters,
    onRemoveProjectType,
    onRemoveStyle,
    onClearBudget,
    onClearLocation,
    onClearRating,
  });

  if (chips.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {chips.map((chip) => (
        <Button
          variant="plain"
          key={chip.id}
          type="button"
          className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-primary hover:bg-primary/10"
          onClick={chip.onRemove}
        >
          <Typography
            variant="caption"
            color="primary"
            className="font-bold"
            as="span"
          >
            {chip.label}
          </Typography>
          <Icon icon={X} size="xs" className="text-primary" />
        </Button>
      ))}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-7 rounded-full px-3 text-xs font-bold normal-case tracking-normal text-muted-foreground hover:text-foreground"
        onClick={onClearAll}
      >
        Clear all
      </Button>
    </div>
  );
}

function buildActiveChips({
  filters,
  onRemoveProjectType,
  onRemoveStyle,
  onClearBudget,
  onClearLocation,
  onClearRating,
}: {
  filters: DesignerListingFilters;
  onRemoveProjectType: (projectType: string) => void;
  onRemoveStyle: (style: string) => void;
  onClearBudget: () => void;
  onClearLocation: () => void;
  onClearRating: () => void;
}) {
  const chips: {
    id: string;
    label: string;
    onRemove: () => void;
  }[] = [];

  if (filters.location !== "all") {
    const activeLocation = LOCATION_OPTIONS.find(
      (locationOption) => locationOption.value === filters.location,
    );
    chips.push({
      id: "location",
      label: activeLocation?.label ?? filters.location,
      onRemove: onClearLocation,
    });
  }

  if (filters.budget[0] !== BUDGET_MIN || filters.budget[1] !== BUDGET_MAX) {
    chips.push({
      id: "budget",
      label: `${formatBudgetLabel(filters.budget[0])} - ${formatBudgetLabel(filters.budget[1])}`,
      onRemove: onClearBudget,
    });
  }

  if (filters.minimumRating > 4) {
    chips.push({
      id: "rating",
      label: `${filters.minimumRating.toFixed(1)}+`,
      onRemove: onClearRating,
    });
  }

  filters.projectTypes.forEach((projectType) => {
    const option = PROJECT_TYPE_OPTIONS.find(
      (item) => item.value === projectType,
    );
    chips.push({
      id: `project-type-${projectType}`,
      label: option?.label ?? projectType,
      onRemove: () => onRemoveProjectType(projectType),
    });
  });

  filters.designStyle.forEach((style) => {
    if (
      !DESIGN_STYLE_OPTIONS.includes(
        style as (typeof DESIGN_STYLE_OPTIONS)[number],
      )
    )
      return;
    chips.push({
      id: `style-${style}`,
      label: style,
      onRemove: () => onRemoveStyle(style),
    });
  });

  return chips;
}

DesignerActiveFilterChips.displayName = "DesignerActiveFilterChips";

export { DesignerActiveFilterChips };

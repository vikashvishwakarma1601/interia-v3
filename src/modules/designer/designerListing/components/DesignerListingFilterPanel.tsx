"use client";

import * as React from "react";

import { MapPin, PaintBrush, Star } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import {
  DESIGN_STYLE_OPTIONS,
  LOCATION_OPTIONS,
  PROJECT_TYPE_OPTIONS,
} from "@/mocks/designer-listing";
import { DesignerBudgetRangeSlider } from "@/modules/designer/designerListing/components/DesignerBudgetRangeSlider";
import { DesignerFilterSectionLabel } from "@/modules/designer/designerListing/components/DesignerFilterSectionLabel";
import { DesignerListingSelect } from "@/modules/designer/designerListing/components/DesignerListingSelect";
import { DesignerRatingFilter } from "@/modules/designer/designerListing/components/DesignerRatingFilter";
import { DesignerStyleChips } from "@/modules/designer/designerListing/components/DesignerStyleChips";
import { formatBudgetLabel } from "@/modules/designer/designerListing/lib/utils";
import type { DesignerListingFilters } from "@/modules/designer/designerListing/types/DesignerListingFilters";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Checkbox, Typography } from "@/components/ui";

const checkboxRootClass =
  "size-5 rounded border-2 border-foreground/30 bg-background hover:bg-primary/5 data-[state=checked]:border-primary data-[state=checked]:bg-primary";

interface DesignerListingFilterPanelProps {
  filters: DesignerListingFilters;
  onFiltersChange: (filters: Partial<DesignerListingFilters>) => void;
  onResetFilters: () => void;
  className?: string;
}

function DesignerListingFilterPanel({
  filters,
  onFiltersChange,
  onResetFilters,
  className,
}: DesignerListingFilterPanelProps) {
  const budgetSummary = `${formatBudgetLabel(filters.budget[0])} - ${formatBudgetLabel(filters.budget[1])}`;

  return (
    <section
      className={cn("space-y-8 rounded-2xl bg-card p-6 shadow-sm", className)}
    >
      <div className="flex items-center justify-between">
        <Typography
          variant="headline4"
          color="default"
          className="text-foreground"
          as="h2"
        >
          Filters
        </Typography>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-auto px-0 text-xs font-bold uppercase tracking-wider text-primary hover:bg-transparent hover:text-primary/80"
          onClick={onResetFilters}
        >
          Reset
        </Button>
      </div>

      <div className="space-y-4">
        <Typography
          variant="overline"
          color="muted"
          className="text-muted-foreground"
          as="h3"
        >
          Location
        </Typography>
        <div className="flex items-center gap-2 rounded-xl bg-background p-3">
          <Icon
            icon={MapPin}
            size="sm"
            className="shrink-0 text-muted-foreground"
          />
          <DesignerListingSelect
            options={[...LOCATION_OPTIONS]}
            value={filters.location}
            onValueChange={(location) => onFiltersChange({ location })}
            fullWidth
            triggerClassName="h-auto min-h-0 border-0 bg-transparent px-0 py-0 text-sm font-medium text-foreground shadow-none hover:bg-transparent focus:border-0 focus:bg-transparent focus:shadow-none data-[state=open]:border-0 data-[state=open]:bg-transparent data-[state=open]:shadow-none"
          />
        </div>
      </div>

      <div className="space-y-4">
        <Typography
          variant="overline"
          color="muted"
          className="text-muted-foreground"
          as="h3"
        >
          Project Type
        </Typography>
        <div className="flex flex-col gap-3">
          {PROJECT_TYPE_OPTIONS.map((projectType) => {
            const isChecked = filters.projectTypes.includes(projectType.value);

            return (
              <Checkbox
                key={projectType.value}
                checked={isChecked}
                onCheckedChange={(checked) => {
                  if (checked === true)
                    return onFiltersChange({
                      projectTypes: Array.from(
                        new Set([...filters.projectTypes, projectType.value]),
                      ),
                    });

                  onFiltersChange({
                    projectTypes: filters.projectTypes.filter(
                      (activeProjectType) =>
                        activeProjectType !== projectType.value,
                    ),
                  });
                }}
                label={projectType.label}
                rootClassName={checkboxRootClass}
                className="gap-3"
              />
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <Typography
            variant="overline"
            color="muted"
            className="text-muted-foreground"
            as="h3"
          >
            Budget Range
          </Typography>
          <Typography
            variant="caption"
            color="primary"
            className="font-bold"
            as="span"
          >
            {budgetSummary}
          </Typography>
        </div>
        <DesignerBudgetRangeSlider
          value={filters.budget}
          onValueChange={(budget) => onFiltersChange({ budget })}
        />
      </div>

      <div className="space-y-4 border-t border-primary/10 pt-6">
        <DesignerFilterSectionLabel icon={PaintBrush}>
          Design Style
        </DesignerFilterSectionLabel>
        <DesignerStyleChips
          options={DESIGN_STYLE_OPTIONS}
          selectedValues={filters.designStyle}
          onToggle={(style) => {
            const isActiveStyle = filters.designStyle.includes(style);

            if (isActiveStyle)
              return onFiltersChange({
                designStyle: filters.designStyle.filter(
                  (activeStyle) => activeStyle !== style,
                ),
              });

            onFiltersChange({
              designStyle: [...filters.designStyle, style],
            });
          }}
        />
      </div>

      <div className="space-y-4">
        <DesignerFilterSectionLabel icon={Star}>
          Minimum Rating
        </DesignerFilterSectionLabel>
        <DesignerRatingFilter
          value={filters.minimumRating}
          onChange={(minimumRating) => onFiltersChange({ minimumRating })}
        />
      </div>
    </section>
  );
}

DesignerListingFilterPanel.displayName = "DesignerListingFilterPanel";

export { DesignerListingFilterPanel };

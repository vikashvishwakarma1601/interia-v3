"use client";

import * as React from "react";

import { FunnelSimple } from "@phosphor-icons/react";

import { SORT_OPTIONS } from "@/mocks/designer-listing";
import { DesignerListingSelect } from "@/modules/designer/designerListing/components/DesignerListingSelect";
import type { DesignerListingSortValue } from "@/modules/designer/designerListing/types/DesignerListingFilters";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

interface DesignerListingToolbarProps {
  totalResults: number;
  sort: DesignerListingSortValue;
  onSortChange: (value: DesignerListingSortValue) => void;
  onOpenMobileFilters: () => void;
}

function DesignerListingToolbar({
  totalResults,
  sort,
  onSortChange,
  onOpenMobileFilters,
}: DesignerListingToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
      <Typography
        variant="headline3"
        color="default"
        className="text-foreground"
        as="h2"
      >
        {totalResults} Designers Found
      </Typography>

      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-9 rounded-lg border-primary/20 px-3 text-xs normal-case tracking-normal lg:hidden"
          onClick={onOpenMobileFilters}
        >
          <Icon icon={FunnelSimple} size="sm" className="text-primary" />
          Filters
        </Button>

        <div className="flex items-center gap-2">
          <Typography
            variant="bodySmallMedium"
            color="muted"
            as="span"
            className="text-muted-foreground"
          >
            Sort by:
          </Typography>
          <DesignerListingSelect
            options={[...SORT_OPTIONS]}
            value={sort}
            onValueChange={(value) =>
              onSortChange(value as DesignerListingSortValue)
            }
            className="w-44 sm:w-52"
            triggerClassName="h-9 min-h-9 rounded-lg border-0 bg-transparent px-1 text-sm font-bold uppercase tracking-wider text-foreground shadow-none hover:bg-transparent focus:border-0 focus:bg-transparent focus:shadow-none data-[state=open]:border-0 data-[state=open]:bg-transparent data-[state=open]:shadow-none"
          />
        </div>
      </div>
    </div>
  );
}

DesignerListingToolbar.displayName = "DesignerListingToolbar";

export { DesignerListingToolbar };

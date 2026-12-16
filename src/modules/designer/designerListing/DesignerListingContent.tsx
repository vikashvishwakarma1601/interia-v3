"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import type { DesignerCardData } from "@/mocks/designer-listing";
import { DesignerCard } from "@/modules/designer/designerListing/components/DesignerCard";
import { DesignerListingToolbar } from "@/modules/designer/designerListing/components/DesignerListingToolbar";
import {
  BUDGET_MAX,
  BUDGET_MIN,
} from "@/modules/designer/designerListing/lib/utils";
import type {
  DesignerListingFilters,
  DesignerListingSortValue,
} from "@/modules/designer/designerListing/types/DesignerListingFilters";

import { Typography } from "@/components/ui";

type DesignerListingContentProps = {
  filters: DesignerListingFilters;
  designers: DesignerCardData[];
  totalResults: number;
  totalPages: number;
  onSortChange: (value: DesignerListingSortValue) => void;
  onPageChange: (page: number) => void;
  onOpenMobileFilters: () => void;
  className?: string;
};

function DesignerListingContent({
  filters,
  designers,
  totalResults,
  totalPages,
  onSortChange,
  onPageChange,
  onOpenMobileFilters,
  className,
}: DesignerListingContentProps) {
  return (
    <section className={cn("min-w-0 flex-1 space-y-6", className)}>
      <DesignerListingToolbar
        totalResults={totalResults}
        sort={filters.sort}
        onSortChange={onSortChange}
        onOpenMobileFilters={onOpenMobileFilters}
      />

      {designers.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-primary/20 bg-white p-8 text-center shadow-sm">
          <Typography
            variant="headline4"
            color="default"
            as="p"
            className="text-cta-dark"
          >
            No designers match your filters
          </Typography>
          <Typography
            variant="bodySmall"
            color="muted"
            as="p"
            className="mt-2 text-contact-body"
          >
            Try widening budget to ${BUDGET_MIN.toLocaleString()} - $
            {BUDGET_MAX.toLocaleString()} or removing some style filters.
          </Typography>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-6">
            {designers.map((designer) => (
              <DesignerCard key={designer.id} designer={designer} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

DesignerListingContent.displayName = "DesignerListingContent";

export { DesignerListingContent };

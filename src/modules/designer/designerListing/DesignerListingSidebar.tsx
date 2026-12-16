"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { DesignerListingFilterPanel } from "@/modules/designer/designerListing/components/DesignerListingFilterPanel";
import type { DesignerListingFilters } from "@/modules/designer/designerListing/types/DesignerListingFilters";

type DesignerListingSidebarProps = {
  filters: DesignerListingFilters;
  onFiltersChange: (filters: Partial<DesignerListingFilters>) => void;
  onResetFilters: () => void;
  className?: string;
};

function DesignerListingSidebar({
  filters,
  onFiltersChange,
  onResetFilters,
  className,
}: DesignerListingSidebarProps) {
  return (
    <aside
      className={cn(
        "hidden w-full shrink-0 lg:block lg:w-80",
        "sticky top-32 left-0",
        className,
      )}
    >
      <DesignerListingFilterPanel
        filters={filters}
        onFiltersChange={onFiltersChange}
        onResetFilters={onResetFilters}
        className="sticky top-32"
      />
    </aside>
  );
}

DesignerListingSidebar.displayName = "DesignerListingSidebar";

export { DesignerListingSidebar };

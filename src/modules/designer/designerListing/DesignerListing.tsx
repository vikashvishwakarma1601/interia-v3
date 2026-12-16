"use client";

import * as React from "react";

import { DESIGNER_QUICK_FILTER_PILLS } from "@/mocks/designer-listing";
import { DesignerListingFilterDrawer } from "@/modules/designer/designerListing/components/DesignerListingFilterDrawer";
import { DesignerListingHero } from "@/modules/designer/designerListing/components/DesignerListingHero";
import { DesignerListingContent } from "@/modules/designer/designerListing/DesignerListingContent";
import { DesignerListingSidebar } from "@/modules/designer/designerListing/DesignerListingSidebar";
import { useDesignerListingFilters } from "@/modules/designer/designerListing/hooks/useDesignerListingFilters";
import { CLEARED_DESIGNER_LISTING_FILTERS } from "@/modules/designer/designerListing/types/DesignerListingFilters";

import { Navbar } from "@/components/shared/navbar/navbar";

function getActiveQuickFilterId(designStyles: string[]) {
  if (designStyles.length === 0) return "all";

  const matchedPill = DESIGNER_QUICK_FILTER_PILLS.find((pill) => {
    if (pill.id === "all") return false;
    if (pill.styles.length !== designStyles.length) return false;

    return pill.styles.every((style) => designStyles.includes(style));
  });

  return matchedPill?.id ?? "all";
}

function DesignerListing() {
  const [isMobileFilterDrawerOpen, setIsMobileFilterDrawerOpen] =
    React.useState(false);

  const { filters, updateFilters, paginatedDesigners, resultMeta } =
    useDesignerListingFilters();

  const activeQuickFilter = getActiveQuickFilterId(filters.designStyle);

  function handleQuickFilterChange(filterId: string) {
    const selectedPill = DESIGNER_QUICK_FILTER_PILLS.find(
      (pill) => pill.id === filterId,
    );

    if (!selectedPill) return;

    updateFilters({
      designStyle: [...selectedPill.styles],
    });
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar activeLink="/designer" />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-6 md:px-8 lg:px-10 lg:py-8">
        <DesignerListingHero
          searchQuery={filters.searchQuery}
          activeQuickFilter={activeQuickFilter}
          onSearchQueryChange={(searchQuery) => updateFilters({ searchQuery })}
          onQuickFilterChange={handleQuickFilterChange}
          onOpenMoreFilters={() => setIsMobileFilterDrawerOpen(true)}
        />

        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <DesignerListingSidebar
            filters={filters}
            onFiltersChange={(nextFilters) => updateFilters(nextFilters)}
            onResetFilters={() =>
              updateFilters({
                ...CLEARED_DESIGNER_LISTING_FILTERS,
                sort: filters.sort,
              })
            }
          />
          <DesignerListingContent
            filters={filters}
            designers={paginatedDesigners}
            totalResults={resultMeta.totalResults}
            totalPages={resultMeta.totalPages}
            onSortChange={(sort) => updateFilters({ sort })}
            onPageChange={(page) => updateFilters({ page })}
            onOpenMobileFilters={() => setIsMobileFilterDrawerOpen(true)}
          />
        </div>
      </main>

      <DesignerListingFilterDrawer
        open={isMobileFilterDrawerOpen}
        onClose={() => setIsMobileFilterDrawerOpen(false)}
        filters={filters}
        onFiltersChange={(nextFilters) => updateFilters(nextFilters)}
        onResetFilters={() =>
          updateFilters({
            ...CLEARED_DESIGNER_LISTING_FILTERS,
            sort: filters.sort,
          })
        }
      />
    </div>
  );
}

DesignerListing.displayName = "DesignerListing";

export default DesignerListing;

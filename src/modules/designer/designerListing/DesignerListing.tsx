"use client";

import * as React from "react";

import { DESIGNER_QUICK_FILTER_PILLS } from "@/modules/designer/designerListing/constants";
import { DesignerListingFilterBar } from "@/modules/designer/designerListing/components/DesignerListingFilterBar";
import { DesignerListingHero } from "@/modules/designer/designerListing/components/DesignerListingHero";
import { DesignerListingContent } from "@/modules/designer/designerListing/DesignerListingContent";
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

  function handleResetFilters() {
    updateFilters({ ...CLEARED_DESIGNER_LISTING_FILTERS });
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar activeLink="/designer" className="border-b border-border" />
      <main className="mx-auto flex w-full min-w-0 max-w-7xl flex-1 flex-col gap-10 px-4 py-10 md:px-8 md:py-12">
        <DesignerListingHero
          searchQuery={filters.searchQuery}
          activeQuickFilter={activeQuickFilter}
          onSearchQueryChange={(searchQuery) => updateFilters({ searchQuery })}
          onQuickFilterChange={handleQuickFilterChange}
          onFeaturedStudioSelect={(searchQuery) =>
            updateFilters({ searchQuery })
          }
        />
        <DesignerListingFilterBar
          filters={filters}
          totalResults={resultMeta.totalResults}
          onFiltersChange={(nextFilters) => updateFilters(nextFilters)}
          onResetFilters={handleResetFilters}
        />
        <DesignerListingContent
          designers={paginatedDesigners}
          onResetFilters={handleResetFilters}
        />
      </main>
    </div>
  );
}

DesignerListing.displayName = "DesignerListing";

export default DesignerListing;

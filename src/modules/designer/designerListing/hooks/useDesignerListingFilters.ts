"use client";

import * as React from "react";

import { DESIGNER_CARD_ITEMS } from "@/mocks/designer-listing";
import { filterDesigners } from "@/modules/designer/designerListing/lib/FilterDesigners";
import {
  CLEARED_DESIGNER_LISTING_FILTERS,
  DEFAULT_DESIGNER_LISTING_FILTERS,
  type DesignerListingFilters,
} from "@/modules/designer/designerListing/types/DesignerListingFilters";

export function useDesignerListingFilters() {
  const [filters, setFilters] = React.useState<DesignerListingFilters>(
    DEFAULT_DESIGNER_LISTING_FILTERS,
  );

  const { paginatedDesigners, resultMeta } = React.useMemo(
    () =>
      filterDesigners({
        designers: DESIGNER_CARD_ITEMS,
        filters,
      }),
    [filters],
  );

  const updateFilters = React.useCallback(
    (nextFilterPatch: Partial<DesignerListingFilters>) => {
      setFilters((previousFilters) => ({
        ...previousFilters,
        ...nextFilterPatch,
        page:
          typeof nextFilterPatch.page === "number" ? nextFilterPatch.page : 1,
      }));
    },
    [],
  );

  const clearFilters = React.useCallback(() => {
    setFilters((previousFilters) => ({
      ...CLEARED_DESIGNER_LISTING_FILTERS,
      sort: previousFilters.sort,
    }));
  }, []);

  return {
    filters,
    updateFilters,
    clearFilters,
    paginatedDesigners,
    resultMeta,
  };
}

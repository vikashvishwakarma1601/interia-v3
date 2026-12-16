import {
  BUDGET_MAX,
  BUDGET_MIN,
} from "@/modules/designer/designerListing/lib/utils";

export interface DesignerListingFilters {
  searchQuery: string;
  location: string;
  budget: [number, number];
  projectTypes: string[];
  designStyle: string[];
  minimumRating: number;
  sort: DesignerListingSortValue;
  page: number;
}

export interface DesignerListingResultMeta {
  totalResults: number;
  totalPages: number;
}

export type DesignerListingSortValue =
  "recommended" | "rating" | "experience" | "budget-low" | "budget-high";

/** Matches Stitch "Desktop - Active Filters" frame defaults */
export const DEFAULT_DESIGNER_LISTING_FILTERS: DesignerListingFilters = {
  searchQuery: "",
  location: "barcelona",
  budget: [15000, 45000],
  projectTypes: ["residential"],
  designStyle: [],
  minimumRating: 4.5,
  sort: "recommended",
  page: 1,
};

export const CLEARED_DESIGNER_LISTING_FILTERS: DesignerListingFilters = {
  searchQuery: "",
  location: "all",
  budget: [BUDGET_MIN, BUDGET_MAX],
  projectTypes: [],
  designStyle: [],
  minimumRating: 4,
  sort: "recommended",
  page: 1,
};

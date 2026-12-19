import { type DesignerCardData } from "@/mocks/designer-listing";
import { DESIGNERS_PER_PAGE } from "@/modules/designer/designerListing/constants";
import type {
  DesignerListingFilters,
  DesignerListingResultMeta,
} from "@/modules/designer/designerListing/types/DesignerListingFilters";

export interface FilterDesignersResult {
  paginatedDesigners: DesignerCardData[];
  resultMeta: DesignerListingResultMeta;
}

export function filterDesigners({
  designers,
  filters,
}: {
  designers: DesignerCardData[];
  filters: DesignerListingFilters;
}): FilterDesignersResult {
  const normalizedQuery = filters.searchQuery.trim().toLowerCase();

  const filteredDesigners = designers
    .filter((designer) => {
      if (normalizedQuery) {
        const matchesSearch =
          designer.name.toLowerCase().includes(normalizedQuery) ||
          designer.location.toLowerCase().includes(normalizedQuery) ||
          designer.styleKeywords.toLowerCase().includes(normalizedQuery) ||
          designer.styles.some((style) =>
            style.toLowerCase().includes(normalizedQuery),
          );

        if (!matchesSearch) return false;
      }

      if (
        filters.location !== "all" &&
        designer.locationKey !== filters.location
      )
        return false;
      if (designer.rating < filters.minimumRating) return false;

      if (designer.estimatedBudget < filters.budget[0]) return false;
      if (designer.estimatedBudget > filters.budget[1]) return false;

      if (
        filters.projectTypes.length > 0 &&
        !filters.projectTypes.some((projectType) =>
          designer.projectTypes.includes(projectType),
        )
      )
        return false;

      if (filters.designStyle.length > 0) {
        const haystack = designer.styleKeywords.toLowerCase();
        const matchesStyle = filters.designStyle.every((style) =>
          haystack.includes(style.toLowerCase()),
        );

        if (!matchesStyle) return false;
      }

      return true;
    })
    .toSorted((a, b) =>
      sortDesigners({ first: a, second: b, sortBy: filters.sort }),
    );

  const totalResults = filteredDesigners.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / DESIGNERS_PER_PAGE));
  const currentPage = Math.min(filters.page, totalPages);
  const pageStart = (currentPage - 1) * DESIGNERS_PER_PAGE;
  const pageEnd = pageStart + DESIGNERS_PER_PAGE;

  return {
    paginatedDesigners: filteredDesigners.slice(pageStart, pageEnd),
    resultMeta: {
      totalResults,
      totalPages,
    },
  };
}

function sortDesigners({
  first,
  second,
  sortBy,
}: {
  first: DesignerCardData;
  second: DesignerCardData;
  sortBy: DesignerListingFilters["sort"];
}) {
  if (sortBy === "rating") return second.rating - first.rating;
  if (sortBy === "experience")
    return second.yearsExperience - first.yearsExperience;
  if (sortBy === "budget-low")
    return first.estimatedBudget - second.estimatedBudget;
  if (sortBy === "budget-high")
    return second.estimatedBudget - first.estimatedBudget;
  return first.recommendedRank - second.recommendedRank;
}

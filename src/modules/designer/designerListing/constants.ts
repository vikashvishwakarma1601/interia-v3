export const DESIGNER_LISTING_META = {
  pageTitle: "Find Your Designer",
  pageDescription:
    "Browse verified professionals and match by style, budget, and location.",
  searchPlaceholder: "Search by name, style, or location...",
} as const;

export const DESIGNER_QUICK_FILTER_PILLS = [
  { id: "all", label: "All Designers", styles: [] as const },
  {
    id: "modern-minimal",
    label: "Modern Minimal",
    styles: ["modern minimal"] as const,
  },
  { id: "japandi", label: "Japandi", styles: ["japandi"] as const },
  {
    id: "mid-century",
    label: "Mid-Century",
    styles: ["mid-century"] as const,
  },
  { id: "industrial", label: "Industrial", styles: ["industrial"] as const },
  { id: "boho", label: "Boho", styles: ["boho"] as const },
] as const;

export const LOCATION_OPTIONS = [
  { value: "all", label: "All Locations" },
  { value: "barcelona", label: "Barcelona, Spain" },
  { value: "madrid", label: "Madrid, Spain" },
  { value: "lisbon", label: "Lisbon, Portugal" },
] as const;

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "rating", label: "Highest Rated" },
  { value: "budget-low", label: "Budget: Low to High" },
  { value: "experience", label: "Most Experienced" },
] as const;

export const PROJECT_TYPE_OPTIONS = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "hospitality", label: "Hospitality" },
] as const;

export const DESIGN_STYLE_OPTIONS = [
  "Modern",
  "Minimalist",
  "Industrial",
  "Scandinavian",
  "Boho",
] as const;

export const DESIGNER_LISTING_BUDGET_OPTIONS = [
  { value: "all", label: "Any Budget" },
  { value: "under-25", label: "Under ₹25,000" },
  { value: "15-45", label: "₹15,000 – ₹45,000" },
  { value: "45-plus", label: "₹45,000+" },
] as const;

export const DESIGNER_LISTING_RATING_OPTIONS = [
  { value: "0", label: "Any Rating" },
  { value: "4.5", label: "4.5+ Stars" },
  { value: "4.8", label: "4.8+ Stars" },
] as const;

export const DESIGNER_LISTING_PROJECT_FILTER_OPTIONS = [
  { value: "all", label: "All Projects" },
  ...PROJECT_TYPE_OPTIONS,
] as const;

export const DESIGNERS_PER_PAGE = 12;

export const HOMEOWNER_SAVED_DESIGNERS_COPY = {
  eyebrow: "Curation Gallery",
  title: "Saved Designers",
  description:
    "Your personal shortlist of premier architectural and interior design talent, curated for your upcoming projects.",
} as const;

export const FILTER_SPECIALIZATION_OPTIONS = [
  { value: "all", label: "All Specializations" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "hospitality", label: "Hospitality" },
] as const;

export const FILTER_PRICE_OPTIONS = [
  { value: "any", label: "Price Range" },
  { value: "under-10k", label: "Under $10,000" },
  { value: "10k-25k", label: "$10,000 – $25,000" },
  { value: "25k-plus", label: "$25,000+" },
] as const;

export const FILTER_SORT_OPTIONS = [
  { value: "rating-desc", label: "Rating: High to Low" },
  { value: "rating-asc", label: "Rating: Low to High" },
  { value: "experience", label: "Most Experience" },
] as const;

export const DESIGNER_PROFILE_TAB_ITEMS = [
  { value: "about", label: "About" },
  { value: "portfolio", label: "Portfolio" },
  { value: "reviews", label: "Reviews" },
] as const;

export const DESIGNER_PROFILE_REVIEW_SORT_OPTIONS = [
  { value: "newest", label: "Sort: Newest" },
  { value: "oldest", label: "Sort: Oldest" },
] as const;

export const DESIGNER_PROFILE_REVIEWS_PAGE_SIZE = 3;

export const DESIGNER_ENQUIRY_PROJECT_OPTIONS = [
  { value: "full-home", label: "Full Home Renovation" },
  { value: "living-kitchen", label: "Living & Kitchen Styling" },
  { value: "fit-out", label: "New Apartment Fit-Out" },
] as const;

export const DESIGNER_ENQUIRY_BUDGET_OPTIONS = [
  { value: "38-60", label: "₹38,000 – ₹60,000" },
  { value: "60-100", label: "₹60,000 – ₹1,00,000" },
  { value: "100-plus", label: "₹1,00,000+" },
] as const;

export const DESIGNER_ENQUIRY_MAX_PICTURE_BYTES = 10 * 1024 * 1024;
export const DESIGNER_ENQUIRY_ACCEPTED_PICTURE_TYPES = [
  "image/jpeg",
  "image/png",
] as const;

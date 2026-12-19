import type {
  InspirationRoomFilter,
  InspirationSortFilter,
  InspirationStyleFilter,
} from "@/mocks/homeowner-saved-inspirations";

export const HOMEOWNER_SAVED_INSPIRATIONS_COPY = {
  eyebrow: "Curation Gallery",
  title: "Saved Inspirations",
  description:
    "Your personal moodboard of standout spaces and details-organized so you can compare, filter, and share as your project evolves.",
} as const;

export const ROOM_FILTER_OPTIONS: {
  value: InspirationRoomFilter;
  label: string;
}[] = [
  { value: "all", label: "All Rooms" },
  { value: "living-room", label: "Living Room" },
  { value: "kitchen", label: "Kitchen" },
  { value: "bedroom", label: "Bedroom" },
  { value: "bathroom", label: "Bathroom" },
  { value: "dining", label: "Dining" },
  { value: "open-plan", label: "Open Plan" },
  { value: "workplace", label: "Workplace" },
  { value: "outdoor", label: "Outdoor" },
];

export const STYLE_FILTER_OPTIONS: {
  value: InspirationStyleFilter;
  label: string;
}[] = [
  { value: "all", label: "All Styles" },
  { value: "modern-minimalist", label: "Modern Minimalist" },
  { value: "japandi", label: "Japandi" },
  { value: "industrial", label: "Industrial" },
];

export const SORT_FILTER_OPTIONS: {
  value: InspirationSortFilter;
  label: string;
}[] = [
  { value: "recommended", label: "Sort: Recommended" },
  { value: "title-asc", label: "Sort: Title A–Z" },
  { value: "title-desc", label: "Sort: Title Z–A" },
];

export const HOMEOWNER_SAVED_INSPIRATIONS_PAGE_SIZE = 6;

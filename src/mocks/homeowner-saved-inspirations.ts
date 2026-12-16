import type { InspirationFeedItem } from "@/mocks/inspiration-feed";
import { INSPIRATION_FEED_ITEMS } from "@/mocks/inspiration-feed";

/** Layout pattern from [Figma Homeowner: Saved Designers / Curation Gallery](https://www.figma.com/design/IXMRZNGr8ytz3L2AuWYu9i/Interia?node-id=72-3185) — adapted for Saved Inspirations. */
export const HOMEOWNER_SAVED_INSPIRATIONS_COPY = {
  eyebrow: "Curation Gallery",
  title: "Saved Inspirations",
  description:
    "Your personal moodboard of standout spaces and details-organized so you can compare, filter, and share as your project evolves.",
} as const;

export type InspirationRoomFilter = "all" | InspirationFeedItem["category"];

export type InspirationStyleFilter =
  "all" | NonNullable<InspirationFeedItem["style"]>;

export type InspirationSortFilter = "recommended" | "title-asc" | "title-desc";

export interface SavedInspirationEntry {
  id: string;
  title: string;
  imageUrl: string;
  href: string;
  primaryTag: string;
  secondaryTag?: string;
  roomLabel: string;
  designerName: string;
  category: InspirationFeedItem["category"];
  style?: InspirationFeedItem["style"];
}

function styleToPrimaryTag(
  style: InspirationFeedItem["style"] | undefined,
): string {
  if (!style) return "Interior";
  if (style === "modern-minimalist") return "Minimalist";
  if (style === "japandi") return "Japandi";
  return "Industrial";
}

const SECONDARY_TAGS = [
  "Eco-Lux",
  "Heritage",
  "Coastal",
  "Editorial",
  "Bespoke",
  "Atelier",
] as const;

/** Rich tiles derived from the global inspiration feed (saved subset). */
export const HOMEOWNER_SAVED_INSPIRATION_ENTRIES: SavedInspirationEntry[] =
  INSPIRATION_FEED_ITEMS.map((item, i) => ({
    id: item.id,
    title: item.title,
    imageUrl: item.imageUrl,
    href: item.href,
    primaryTag: styleToPrimaryTag(item.style),
    secondaryTag: SECONDARY_TAGS[i % SECONDARY_TAGS.length],
    roomLabel: item.roomLabel,
    designerName: item.designerName,
    category: item.category,
    style: item.style,
  }));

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

export function filterSavedInspirationEntries(
  entries: SavedInspirationEntry[],
  room: InspirationRoomFilter,
  style: InspirationStyleFilter,
  sort: InspirationSortFilter,
): SavedInspirationEntry[] {
  let next = entries.filter((e) => {
    if (room !== "all" && e.category !== room) return false;
    if (style !== "all" && e.style !== style) return false;
    return true;
  });

  next = [...next].sort((a, b) => {
    if (sort === "title-asc") return a.title.localeCompare(b.title);
    if (sort === "title-desc") return b.title.localeCompare(a.title);
    return 0;
  });

  return next;
}

/** Total for pagination footer (demo total vs. loaded subset). */
export const HOMEOWNER_SAVED_INSPIRATIONS_TOTAL = 12;

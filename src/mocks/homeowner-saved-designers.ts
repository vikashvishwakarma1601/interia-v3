import {
  DESIGNER_CARD_ITEMS,
  type DesignerCardData,
} from "@/mocks/designer-listing";

export interface HomeownerSavedDesignerDisplay extends DesignerCardData {
  tagPrimary: string;
  tagSecondary: string;
  reviewCount: number;
  /** Whole dollars for display, e.g. 12000 → $12,000 */
  startingAtUsd: number;
  /** e.g. "43 Luxury Villas" */
  projectSummary: string;
}

const TAG_SETS: [string, string][] = [
  ["Minimalist", "Eco-Lux"],
  ["Contemporary", "Urban"],
  ["Scandinavian", "Wellness"],
  ["Coastal", "Luxury"],
];

const PROJECT_LINES = [
  "43 Luxury Villas",
  "38 Urban Lofts",
  "52 Nordic Homes",
  "29 Coastal Estates",
] as const;

const STARTING_PRICES = [12_000, 8_500, 15_000, 6_200] as const;

/** Rich rows for [Figma Saved Designers](https://www.figma.com/design/IXMRZNGr8ytz3L2AuWYu9i/Interia?node-id=72-3185). */
export const HOMEOWNER_SAVED_DESIGNERS_DISPLAY: HomeownerSavedDesignerDisplay[] =
  DESIGNER_CARD_ITEMS.map((d, i) => ({
    ...d,
    tagPrimary: TAG_SETS[i]?.[0] ?? "Minimalist",
    tagSecondary: TAG_SETS[i]?.[1] ?? "Eco-Lux",
    reviewCount: 128,
    startingAtUsd: STARTING_PRICES[i] ?? 12_000,
    projectSummary: PROJECT_LINES[i] ?? "42 Luxury Villas",
  }));

/** Total saved count for pagination / footer copy (sample). */
export const HOMEOWNER_SAVED_DESIGNERS_TOTAL = 12;

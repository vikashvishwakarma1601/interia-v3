/** Static copy and options for the post-requirement flow (aligned with Figma). */

export const POST_REQUIREMENT_TOTAL_STEPS = 4;
export const POST_REQUIREMENT_UPLOAD_MAX_BYTES = 10 * 1024 * 1024;
export const POST_REQUIREMENT_UPLOAD_ACCEPT = "image/jpeg,image/png,image/webp";
export const POST_REQUIREMENT_DRAFT_KEY = "interia:post-requirement-draft-v1";

export interface ProjectTypeOption {
  id: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  imageUrl: string;
  /** Bento grid span hints */
  layout: "hero" | "square";
}

export const PROJECT_TYPE_OPTIONS: ProjectTypeOption[] = [
  {
    id: "full-home",
    title: "Full Home Renovation",
    subtitle: "Comprehensive Scope",
    eyebrow: "Comprehensive Scope",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&h=600&fit=crop&q=80",
    layout: "hero",
  },
  {
    id: "kitchen",
    title: "Kitchen Remodel",
    subtitle: "",
    eyebrow: "",
    imageUrl:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&h=600&fit=crop&q=80",
    layout: "square",
  },
  {
    id: "bathroom",
    title: "Bathroom Refresh",
    subtitle: "",
    eyebrow: "",
    imageUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=600&fit=crop&q=80",
    layout: "square",
  },
  {
    id: "living",
    title: "Living Room Design",
    subtitle: "",
    eyebrow: "",
    imageUrl:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=600&fit=crop&q=80",
    layout: "square",
  },
  {
    id: "office",
    title: "Office Space",
    subtitle: "",
    eyebrow: "",
    imageUrl:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&h=600&fit=crop&q=80",
    layout: "square",
  },
];

export function getProjectTypeById(
  id: string | null,
): ProjectTypeOption | undefined {
  if (!id) return undefined;
  return PROJECT_TYPE_OPTIONS.find((p) => p.id === id);
}

export interface BudgetTierOption {
  id: string;
  tierLabel: string;
  rangeLabel: string;
}

export const BUDGET_TIER_OPTIONS: BudgetTierOption[] = [
  { id: "standard", tierLabel: "Standard", rangeLabel: "$25k - $50k" },
  { id: "premium", tierLabel: "Premium", rangeLabel: "$50k - $100k" },
  { id: "luxury", tierLabel: "Luxury", rangeLabel: "$100k - $250k" },
  { id: "bespoke", tierLabel: "Bespoke", rangeLabel: "$250k+" },
];

export interface TimelineOption {
  id: string;
  label: string;
}

export const TIMELINE_OPTIONS: TimelineOption[] = [
  { id: "1-3", label: "1 - 3 Months (Accelerated)" },
  { id: "3-6", label: "3 - 6 Months (Standard)" },
  { id: "6-8", label: "6 - 8 Months (Extended)" },
  { id: "8-12", label: "8 - 12 Months (Major build)" },
];

export interface InvestmentBandOption {
  id: string;
  label: string;
}

export const INVESTMENT_BAND_OPTIONS: InvestmentBandOption[] = [
  { id: "define", label: "Define Range" },
  { id: "under-100", label: "Under $100k" },
  { id: "100-250", label: "$100k - $250k" },
  { id: "250-plus", label: "$250k+" },
];

export interface AestheticOption {
  id: string;
  label: string;
}

export const AESTHETIC_OPTIONS: AestheticOption[] = [
  { id: "select", label: "Select Aesthetic" },
  { id: "minimal", label: "Modern Minimal" },
  { id: "warm", label: "Warm Organic" },
  { id: "industrial", label: "Industrial Loft" },
  { id: "classic", label: "Classic Traditional" },
];

export const MATERIAL_SUGGESTIONS = [
  "Hardwood",
  "Marble",
  "Brass",
  "Linen",
  "Concrete",
] as const;

/** Map budget tier to a display value for review (illustrative). */
export function getEstimatedValueLabel(budgetTierId: string | null): string {
  switch (budgetTierId) {
    case "standard":
      return "$35,000";
    case "premium":
      return "$75,000";
    case "luxury":
      return "$175,000";
    case "bespoke":
      return "$215,000";
    default:
      return "—";
  }
}

export function getTimelineShortLabel(timelineId: string | null): string {
  switch (timelineId) {
    case "1-3":
      return "1 - 3 Months";
    case "3-6":
      return "3 - 6 Months";
    case "6-8":
      return "6 - 8 Months";
    case "8-12":
      return "8 - 12 Months";
    default:
      return "—";
  }
}

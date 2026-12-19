import { Armchair, Bed, CookingPot, Desktop } from "@/icons/phosphor";
import type { Icon as PhosphorIcon } from "@/icons/phosphor";

import type {
  BudgetAllocationSlice,
  MaterialQualityId,
  RoomTypeId,
} from "@/modules/budgetEstimator/types";

export const BUDGET_ESTIMATOR_TOTAL_STEPS = 6;

/** Questions screen matches Figma “Step 2 of 6”. */
export const BUDGET_ESTIMATOR_QUESTIONS_STEP_INDEX = 2;

export const BUDGET_SQFT_MIN = 100;
export const BUDGET_SQFT_MAX = 2000;
export const BUDGET_SQFT_STEP = 10;
export const BUDGET_SQFT_DEFAULT = 450;

export const PROJECT_BADGE_LABEL = "Master Bedroom Redesign";

export const BREADCRUMB_HOME = { label: "Home", href: "/" };
export const BREADCRUMB_ESTIMATOR = {
  label: "Estimator",
  href: "/budget-estimator",
};

export const ROOM_TYPE_OPTIONS: {
  id: RoomTypeId;
  title: string;
  subtitle: string;
  icon: PhosphorIcon;
}[] = [
  { id: "bedroom", title: "Bedroom", subtitle: "Restful sanctuary", icon: Bed },
  {
    id: "living-room",
    title: "Living Room",
    subtitle: "Social hub",
    icon: Armchair,
  },
  {
    id: "kitchen",
    title: "Kitchen",
    subtitle: "Culinary space",
    icon: CookingPot,
  },
  {
    id: "home-office",
    title: "Home Office",
    subtitle: "Productive zone",
    icon: Desktop,
  },
];

export const MATERIAL_QUALITY_OPTIONS: {
  id: MaterialQualityId;
  title: string;
  subtitle: string;
}[] = [
  { id: "essential", title: "Essential", subtitle: "Budget-friendly" },
  { id: "premium", title: "Premium", subtitle: "Designer picks" },
  { id: "luxury", title: "Luxury", subtitle: "High-end bespoke" },
];

export const QUESTIONS_TITLE = "Tell us about your space";

export const ROOM_SECTION_TITLE = "Select your room type";
export const ROOM_SECTION_DESCRIPTION =
  "Choose the primary area you want to furnish and design.";

export const AREA_SECTION_TITLE = "Estimated area (sq ft)";
export const AREA_SECTION_DESCRIPTION =
  "Provide an approximate measurement of the floor space.";

export const MATERIAL_SECTION_TITLE = "Material quality preference";
export const MATERIAL_SECTION_DESCRIPTION =
  "This helps us estimate furniture and finish costs.";

export const DRAFT_SAVED_LABEL = "Draft saved 2m ago";
export const AUTO_SAVE_HINT = "Changes are saved automatically";

export const CONTINUE_CTA = "Continue to Design Style";
export const BACK_LABEL = "Back";

export const RESULTS_HERO_LABEL = "Estimated Cost Range";
export const RESULTS_DISCLAIMER: [string, string] = [
  "This estimate is based on mid-range materials and standard",
  "professional labor rates in your area.",
];

export const BUDGET_ALLOCATION_SLICES: Omit<
  BudgetAllocationSlice,
  "percent"
>[] = [
  { key: "materials", label: "Materials", colorClass: "bg-primary" },
  { key: "furniture", label: "Furniture", colorClass: "bg-blue-500" },
  { key: "labor", label: "Labor", colorClass: "bg-green-500" },
];

export const DESIGNER_PREVIEW_HEADING = "Top Designers for your Range";

export const FOOTER_COPY =
  "© 2024 Budget Estimator Tool. All prices are indicative.";

export const BUDGET_ROOM_MULTIPLIER: Record<RoomTypeId, number> = {
  bedroom: 1,
  "living-room": 1.15,
  kitchen: 1.25,
  "home-office": 0.95,
};

export const BUDGET_MATERIAL_BASE: Record<
  MaterialQualityId,
  { min: number; max: number }
> = {
  essential: { min: 45_000, max: 110_000 },
  premium: { min: 80_000, max: 200_000 },
  luxury: { min: 140_000, max: 380_000 },
};

export const BUDGET_SQFT_BASE = 450;

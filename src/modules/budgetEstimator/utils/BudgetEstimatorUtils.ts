import {
  BUDGET_ALLOCATION_SLICES,
  RESULTS_DISCLAIMER,
} from "@/mocks/budget-estimator-constants";
import type {
  BudgetAllocationSlice,
  BudgetEstimateResult,
  BudgetEstimatorFormState,
  MaterialQualityId,
  RoomTypeId,
} from "@/modules/budgetEstimator/types";

const ROOM_MULTIPLIER: Record<RoomTypeId, number> = {
  bedroom: 1,
  "living-room": 1.15,
  kitchen: 1.25,
  "home-office": 0.95,
};

const MATERIAL_BASE: Record<MaterialQualityId, { min: number; max: number }> = {
  essential: { min: 45_000, max: 110_000 },
  premium: { min: 80_000, max: 200_000 },
  luxury: { min: 140_000, max: 380_000 },
};

const SQFT_BASE = 450;

function formatInr(value: number): string {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function formatInrRange(min: number, max: number): string {
  return `${formatInr(min)} – ${formatInr(max)}`;
}

export function computeBudgetEstimate(
  form: BudgetEstimatorFormState,
): BudgetEstimateResult {
  const { roomTypeId, sqFt, materialQualityId } = form;
  const base = MATERIAL_BASE[materialQualityId];
  const areaFactor = sqFt / SQFT_BASE;
  const roomFactor = ROOM_MULTIPLIER[roomTypeId];

  const min = Math.round(base.min * areaFactor * roomFactor);
  const max = Math.round(base.max * areaFactor * roomFactor);

  const materialsMin = Math.round(min * 0.5);
  const furnitureMin = Math.round(min * 0.3);
  const laborMin = Math.round(min * 0.15);

  const breakdown = [
    {
      key: "materials" as const,
      label: "Materials",
      amountLabel: `${formatInr(materialsMin)}+`,
      description: "Paint, flooring, hardware, and lighting fixtures.",
    },
    {
      key: "furniture" as const,
      label: "Furniture",
      amountLabel: `${formatInr(furnitureMin)}+`,
      description: "Bed frame, side tables, and wardrobe essentials.",
    },
    {
      key: "labor" as const,
      label: "Labor",
      amountLabel: `${formatInr(laborMin)}+`,
      description: "Professional installation, painting, and cleanup.",
    },
  ];

  const allocation: BudgetAllocationSlice[] = BUDGET_ALLOCATION_SLICES.map(
    (slice, i) => {
      const percents = [50, 30, 20];
      return {
        ...slice,
        percent: percents[i] ?? 0,
        label: `${slice.label} (${percents[i]}%)`,
      };
    },
  );

  return {
    min,
    max,
    breakdown,
    allocation,
    summaryLines: RESULTS_DISCLAIMER,
  };
}

export function progressPercent(
  currentStep: number,
  totalSteps: number,
): number {
  return Math.min(100, Math.round((currentStep / totalSteps) * 100));
}

export const BUDGET_MIN = 1000;
export const BUDGET_MAX = 50000;
export const BUDGET_SLIDER_STEP = 500;

export const BUDGET_PRESET_RANGES = {
  all: [BUDGET_MIN, BUDGET_MAX],
  "under-25": [BUDGET_MIN, 24999],
  "15-45": [15000, 45000],
  "45-plus": [45000, BUDGET_MAX],
} as const;

export type BudgetPreset = keyof typeof BUDGET_PRESET_RANGES;

export function formatBudgetLabel(value: number): string {
  if (value >= BUDGET_MAX) return "₹50,000+";
  return `₹${value.toLocaleString("en-IN")}`;
}

export function budgetPresetFromRange(
  range: readonly [number, number],
): BudgetPreset {
  const match = (
    Object.entries(BUDGET_PRESET_RANGES) as [
      BudgetPreset,
      readonly [number, number],
    ][]
  ).find(([, value]) => value[0] === range[0] && value[1] === range[1]);

  return match?.[0] ?? "all";
}

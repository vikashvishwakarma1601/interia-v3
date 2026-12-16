export const BUDGET_MIN = 1000;
export const BUDGET_MAX = 50000;
export const BUDGET_SLIDER_STEP = 500;

export function formatBudgetLabel(value: number): string {
  if (value >= BUDGET_MAX) return "₹50,000+";
  return `₹${value.toLocaleString("en-IN")}`;
}

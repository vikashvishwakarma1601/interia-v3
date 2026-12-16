export type BudgetEstimatorPhase = "questions" | "results";

export type RoomTypeId = "bedroom" | "living-room" | "kitchen" | "home-office";

export type MaterialQualityId = "essential" | "premium" | "luxury";

export type BudgetBreakdownKey = "materials" | "furniture" | "labor";

export interface BudgetBreakdownItem {
  key: BudgetBreakdownKey;
  label: string;
  amountLabel: string;
  description: string;
}

export interface BudgetAllocationSlice {
  key: BudgetBreakdownKey;
  label: string;
  percent: number;
  colorClass: string;
}

export interface BudgetEstimateResult {
  min: number;
  max: number;
  breakdown: BudgetBreakdownItem[];
  allocation: BudgetAllocationSlice[];
  summaryLines: [string, string];
}

export interface BudgetEstimatorFormState {
  roomTypeId: RoomTypeId;
  sqFt: number;
  materialQualityId: MaterialQualityId;
}

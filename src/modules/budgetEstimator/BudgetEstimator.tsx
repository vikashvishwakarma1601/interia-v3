"use client";

import * as React from "react";

import { useRouter } from "next/navigation";

import {
  BUDGET_SQFT_DEFAULT,
  MATERIAL_QUALITY_OPTIONS,
  ROOM_TYPE_OPTIONS,
} from "@/modules/budgetEstimator/constants";
import { BudgetEstimatorQuestions } from "@/modules/budgetEstimator/steps/BudgetEstimatorQuestions";
import { BudgetEstimatorResults } from "@/modules/budgetEstimator/steps/BudgetEstimatorResults";
import type {
  BudgetEstimatorFormState,
  BudgetEstimatorPhase,
} from "@/modules/budgetEstimator/types";
import { computeBudgetEstimate } from "@/modules/budgetEstimator/utils/BudgetEstimatorUtils";

const defaultRoom = ROOM_TYPE_OPTIONS[0]?.id ?? "bedroom";
const defaultMaterial = MATERIAL_QUALITY_OPTIONS[1]?.id ?? "premium";

const initialForm: BudgetEstimatorFormState = {
  roomTypeId: defaultRoom,
  sqFt: BUDGET_SQFT_DEFAULT,
  materialQualityId: defaultMaterial,
};

function BudgetEstimator() {
  const router = useRouter();
  const [phase, setPhase] = React.useState<BudgetEstimatorPhase>("questions");
  const [form, setForm] = React.useState<BudgetEstimatorFormState>(initialForm);

  const estimate = React.useMemo(() => computeBudgetEstimate(form), [form]);

  const goResults = () => setPhase("results");
  const goQuestions = () => setPhase("questions");

  const handleExit = () => {
    router.back();
  };

  if (phase === "results") {
    return (
      <BudgetEstimatorResults
        estimate={estimate}
        onBackToQuestions={goQuestions}
        onFindDesigners={() => router.push("/designer")}
        onSaveEstimate={() => undefined}
      />
    );
  }

  return (
    <BudgetEstimatorQuestions
      form={form}
      onChange={setForm}
      onContinue={goResults}
      onBack={handleExit}
    />
  );
}

BudgetEstimator.displayName = "BudgetEstimator";

export { BudgetEstimator };

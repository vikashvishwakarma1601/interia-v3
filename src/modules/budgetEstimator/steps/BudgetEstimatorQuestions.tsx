"use client";

import * as React from "react";

import {
  AREA_SECTION_DESCRIPTION,
  AREA_SECTION_TITLE,
  AUTO_SAVE_HINT,
  BUDGET_ESTIMATOR_QUESTIONS_STEP_INDEX,
  BUDGET_ESTIMATOR_TOTAL_STEPS,
  BUDGET_SQFT_MAX,
  BUDGET_SQFT_MIN,
  BUDGET_SQFT_STEP,
  CONTINUE_CTA,
  DRAFT_SAVED_LABEL,
  MATERIAL_QUALITY_OPTIONS,
  MATERIAL_SECTION_DESCRIPTION,
  MATERIAL_SECTION_TITLE,
  QUESTIONS_TITLE,
  ROOM_SECTION_DESCRIPTION,
  ROOM_SECTION_TITLE,
  ROOM_TYPE_OPTIONS,
} from "@/modules/budgetEstimator/constants";
import {
  BudgetAreaSliderCard,
  BudgetEstimatorAppHeader,
  BudgetEstimatorQuestionProgress,
  BudgetMaterialQualityGrid,
  BudgetQuestionFooterActions,
  BudgetRoomTypeGrid,
} from "@/modules/budgetEstimator/components/budget-estimator";
import type {
  BudgetEstimatorFormState,
  MaterialQualityId,
  RoomTypeId,
} from "@/modules/budgetEstimator/types";
import { progressPercent } from "@/modules/budgetEstimator/utils/BudgetEstimatorUtils";

interface BudgetEstimatorQuestionsProps {
  form: BudgetEstimatorFormState;
  onChange: (next: BudgetEstimatorFormState) => void;
  onContinue: () => void;
  onBack: () => void;
}

function BudgetEstimatorQuestions({
  form,
  onChange,
  onContinue,
  onBack,
}: BudgetEstimatorQuestionsProps) {
  const pct = progressPercent(
    BUDGET_ESTIMATOR_QUESTIONS_STEP_INDEX,
    BUDGET_ESTIMATOR_TOTAL_STEPS,
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <BudgetEstimatorAppHeader
        mode="questions"
        draftLabel={DRAFT_SAVED_LABEL}
        onClose={onBack}
      />
      <main className="mx-auto flex w-full max-w-4xl flex-col px-6 py-12">
        <BudgetEstimatorQuestionProgress
          stepLabel={`Step ${BUDGET_ESTIMATOR_QUESTIONS_STEP_INDEX} of ${BUDGET_ESTIMATOR_TOTAL_STEPS}`}
          title={QUESTIONS_TITLE}
          percentLabel={`${pct}%`}
          currentStep={BUDGET_ESTIMATOR_QUESTIONS_STEP_INDEX}
          totalSteps={BUDGET_ESTIMATOR_TOTAL_STEPS}
        />

        <div className="flex flex-col gap-12 mb-8">
          <BudgetRoomTypeGrid
            options={ROOM_TYPE_OPTIONS}
            selectedId={form.roomTypeId}
            onSelect={(id) =>
              onChange({ ...form, roomTypeId: id as RoomTypeId })
            }
            title={ROOM_SECTION_TITLE}
            description={ROOM_SECTION_DESCRIPTION}
          />

          <BudgetAreaSliderCard
            min={BUDGET_SQFT_MIN}
            max={BUDGET_SQFT_MAX}
            step={BUDGET_SQFT_STEP}
            value={form.sqFt}
            onValueChange={(sqFt) => onChange({ ...form, sqFt })}
            title={AREA_SECTION_TITLE}
            description={AREA_SECTION_DESCRIPTION}
          />

          <BudgetMaterialQualityGrid
            options={MATERIAL_QUALITY_OPTIONS}
            selectedId={form.materialQualityId}
            onSelect={(id) =>
              onChange({ ...form, materialQualityId: id as MaterialQualityId })
            }
            title={MATERIAL_SECTION_TITLE}
            description={MATERIAL_SECTION_DESCRIPTION}
          />
        </div>

        <BudgetQuestionFooterActions
          onBack={onBack}
          onContinue={onContinue}
          hint={AUTO_SAVE_HINT}
          continueLabel={CONTINUE_CTA}
        />
      </main>
    </div>
  );
}

BudgetEstimatorQuestions.displayName = "BudgetEstimatorQuestions";

export { BudgetEstimatorQuestions };

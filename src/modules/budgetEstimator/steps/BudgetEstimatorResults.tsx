"use client";

import * as React from "react";

import { DEFAULT_DESIGNERS } from "@/mocks/budget-estimator";
import {
  BREADCRUMB_ESTIMATOR,
  BREADCRUMB_HOME,
  DESIGNER_PREVIEW_HEADING,
  PROJECT_BADGE_LABEL,
  RESULTS_HERO_LABEL,
} from "@/modules/budgetEstimator/constants";
import {
  BudgetAllocationBar,
  BudgetBreakdownGrid,
  BudgetDesignerPreviewGrid,
  BudgetEstimatorAppHeader,
  BudgetHeroResultSection,
  BudgetResultsActions,
} from "@/modules/budgetEstimator/components/budget-estimator";
import type { BudgetEstimateResult } from "@/modules/budgetEstimator/types";
import { formatInrRange } from "@/modules/budgetEstimator/utils/BudgetEstimatorUtils";

interface BudgetEstimatorResultsProps {
  estimate: BudgetEstimateResult;
  onBackToQuestions: () => void;
  onFindDesigners?: () => void;
  onSaveEstimate?: () => void;
}

function BudgetEstimatorResults({
  estimate,
  onBackToQuestions,
  onFindDesigners,
  onSaveEstimate,
}: BudgetEstimatorResultsProps) {
  const crumbs = [BREADCRUMB_HOME, BREADCRUMB_ESTIMATOR, { label: "Results" }];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <BudgetEstimatorAppHeader mode="results" />
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* <BudgetEstimatorBreadcrumbs items={crumbs} /> */}
          {/* <Button
            type="button"
            variant="ghost"
            className="self-start text-primary sm:self-auto"
            onClick={onBackToQuestions}
          >
            Edit inputs
          </Button> */}
        </div>

        <BudgetHeroResultSection
          badgeLabel={PROJECT_BADGE_LABEL}
          eyebrow={RESULTS_HERO_LABEL}
          rangeLabel={formatInrRange(estimate.min, estimate.max)}
          summaryLines={estimate.summaryLines}
        />

        <BudgetBreakdownGrid items={estimate.breakdown} />

        <BudgetAllocationBar slices={estimate.allocation} />

        <BudgetResultsActions
          onFindDesigners={onFindDesigners}
          onSaveEstimate={onSaveEstimate}
        />

        <BudgetDesignerPreviewGrid
          heading={DESIGNER_PREVIEW_HEADING}
          designers={DEFAULT_DESIGNERS}
        />
      </main>
    </div>
  );
}

BudgetEstimatorResults.displayName = "BudgetEstimatorResults";

export { BudgetEstimatorResults };

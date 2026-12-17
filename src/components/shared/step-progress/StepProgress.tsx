"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Progress, Typography } from "@/components/ui";

interface StepProgressProps {
  currentStep: number;
  totalSteps: number;
  label?: string;
  stepDescription?: string;
  className?: string;
}

function StepProgress({
  currentStep,
  totalSteps,
  label = "Onboarding",
  stepDescription,
  className,
}: StepProgressProps) {
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className={cn("flex w-full flex-col gap-3", className)}>
      <div className="flex items-center justify-between gap-4">
        <Typography
          variant="bodySmallBold"
          color="primary"
          className="text-sm font-semibold tracking-wide"
          as="span"
        >
          {label}
        </Typography>
        <Typography
          variant="bodySmall"
          color="muted"
          className="shrink-0 text-sm text-muted-foreground"
        >
          {percentage}% Complete
        </Typography>
      </div>
      {stepDescription ? (
        <Typography
          variant="subtitle2"
          color="default"
          className="font-semibold text-foreground"
        >
          {stepDescription}
        </Typography>
      ) : null}
      <Progress
        value={currentStep}
        max={totalSteps}
        size="md"
        className="bg-primary/10"
      />
    </div>
  );
}

StepProgress.displayName = "StepProgress";

export { StepProgress };
export type { StepProgressProps };

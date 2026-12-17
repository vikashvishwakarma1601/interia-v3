"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Progress, Typography } from "@/components/ui";

export interface ConsultationBookingStepHeaderProps {
  currentStep: number;
  totalSteps: number;
  /** Short phase name shown after the colon, e.g. "Selection". */
  phaseLabel: string;
  className?: string;
}

function ConsultationBookingStepHeader({
  currentStep,
  totalSteps,
  phaseLabel,
  className,
}: ConsultationBookingStepHeaderProps) {
  const stepLine = `Step ${currentStep} of ${totalSteps}: ${phaseLabel}`;

  return (
    <div className={cn("flex w-full flex-col gap-4", className)}>
      <div className="flex flex-col gap-2">
        <Typography
          variant="overline"
          color="primary"
          className="text-xs font-bold tracking-[0.2em]"
          as="p"
        >
          Consultation booking
        </Typography>
        <Typography
          variant="subtitle2"
          color="default"
          className="font-semibold text-foreground"
          as="p"
        >
          {stepLine}
        </Typography>
      </div>
      <Progress
        value={currentStep}
        max={totalSteps}
        size="md"
        className="h-2 bg-primary/15"
      />
    </div>
  );
}

ConsultationBookingStepHeader.displayName = "ConsultationBookingStepHeader";

export { ConsultationBookingStepHeader };

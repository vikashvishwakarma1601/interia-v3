"use client";

import * as React from "react";

import { Check } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import { POST_REQUIREMENT_STEP_LABELS } from "@/modules/homeowner/postRequirement/StepMeta";
import type { PostRequirementStep } from "@/modules/homeowner/postRequirement/types";

import { Icon } from "@/components/shared/icon/icon";

export interface RequirementJourneyStepperProps {
  currentStep: PostRequirementStep;
  className?: string;
}

const TOTAL = 4;

function RequirementJourneyStepper({
  currentStep,
  className,
}: RequirementJourneyStepperProps) {
  const lineFill = ((currentStep - 1) / (TOTAL - 1)) * 100;

  return (
    <div className={cn("relative w-full max-w-4xl", className)}>
      <div
        className="pointer-events-none absolute left-[8%] right-[8%] top-5 h-0.5 bg-[#ebe7e6]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-[8%] top-5 h-0.5 bg-primary transition-[width] duration-300 ease-out"
        style={{ width: `${(lineFill / 100) * 84}%` }}
        aria-hidden
      />
      <div className="relative flex w-full items-start justify-between">
        {POST_REQUIREMENT_STEP_LABELS.map((item, index) => {
          const n = (index + 1) as PostRequirementStep;
          const done = currentStep > n;
          const active = currentStep === n;

          return (
            <div key={item.key} className="flex flex-col items-center">
              <div
                className={cn(
                  "relative flex items-center justify-center rounded-full border-2 bg-white transition-colors",
                  done &&
                    "size-10 border-primary bg-primary shadow-[0_0_0_4px_var(--color-canvas)]",
                  !done &&
                    active &&
                    "size-12 border-primary shadow-[0_0_0_4px_var(--color-canvas),0_20px_25px_-5px_rgba(238,95,47,0.1)]",
                  !done &&
                    !active &&
                    "size-10 border-[#e5e0df] shadow-[0_0_0_4px_var(--color-canvas)]",
                )}
              >
                {done ? (
                  <Icon
                    icon={Check}
                    size="sm"
                    className="text-white"
                    weight="bold"
                    aria-hidden
                  />
                ) : (
                  <span
                    className={cn(
                      "text-sm font-bold leading-5",
                      active
                        ? "text-primary text-lg leading-7"
                        : "text-[#e5e0df]",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
              </div>
              <p
                className={cn(
                  "pt-3 text-[10px] font-bold uppercase tracking-wide",
                  active
                    ? "text-primary"
                    : done
                      ? "text-cta-dark"
                      : "text-slate-400",
                )}
              >
                {item.short}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

RequirementJourneyStepper.displayName = "RequirementJourneyStepper";

export { RequirementJourneyStepper };

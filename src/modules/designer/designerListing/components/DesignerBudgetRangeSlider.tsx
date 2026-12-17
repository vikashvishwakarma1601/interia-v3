"use client";

import * as React from "react";

import {
  BUDGET_MAX,
  BUDGET_MIN,
  BUDGET_SLIDER_STEP,
  formatBudgetLabel,
} from "@/modules/designer/designerListing/lib/utils";

import { Slider, Typography } from "@/components/ui";

type DesignerBudgetRangeSliderProps = {
  value: [number, number];
  onValueChange: (next: [number, number]) => void;
  className?: string;
};

function DesignerBudgetRangeSlider({
  value,
  onValueChange,
  className,
}: DesignerBudgetRangeSliderProps) {
  return (
    <div className={className}>
      <Slider
        min={BUDGET_MIN}
        max={BUDGET_MAX}
        step={BUDGET_SLIDER_STEP}
        value={value}
        onValueChange={(v) => {
          const next = Array.isArray(v) ? [...v] : [v];
          if (next.length >= 2) {
            onValueChange([next[0]!, next[1]!]);
          }
        }}
        className="w-full"
      />
      <div className="mt-4 flex items-start justify-between">
        <Typography
          variant="caption"
          color="muted"
          className="font-medium text-muted-foreground"
          as="span"
        >
          {formatBudgetLabel(value[0] ?? BUDGET_MIN)}
        </Typography>
        <Typography
          variant="caption"
          color="muted"
          className="font-medium text-muted-foreground"
          as="span"
        >
          {formatBudgetLabel(value[1] ?? BUDGET_MAX)}
        </Typography>
      </div>
    </div>
  );
}

DesignerBudgetRangeSlider.displayName = "DesignerBudgetRangeSlider";

export { DesignerBudgetRangeSlider };

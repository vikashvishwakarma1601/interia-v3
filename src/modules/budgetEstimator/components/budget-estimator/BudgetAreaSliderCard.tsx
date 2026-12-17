"use client";

import { Ruler } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Slider, Typography } from "@/components/ui";

interface BudgetAreaSliderCardProps {
  min: number;
  max: number;
  step: number;
  value: number;
  onValueChange: (sqFt: number) => void;
  title: string;
  description: string;
  className?: string;
}

function BudgetAreaSliderCard({
  min,
  max,
  step,
  value,
  onValueChange,
  title,
  description,
  className,
}: BudgetAreaSliderCardProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Icon icon={Ruler} size="md" className="text-foreground" />
          <Typography
            variant="headline4"
            color="default"
            className=" text-foreground"
            as="h4"
          >
            {title}
          </Typography>
        </div>
        <Typography
          variant="body"
          color="muted"
          className="text-muted-foreground"
          as="p"
        >
          {description}
        </Typography>
      </div>
      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-8">
        <div className="flex items-center justify-between gap-4">
          <Typography
            variant="bodyBold"
            color="muted"
            className="text-muted-foreground"
            as="span"
          >
            {min} sq ft
          </Typography>
          <div className="flex h-9 min-w-32 items-center justify-center gap-1 rounded-lg bg-primary px-6 text-white">
            <Typography
              variant="headline4"
              color="inherit"
              className="font-bold text-white"
              as="span"
            >
              {value}
            </Typography>
            <Typography
              variant="bodySmall"
              color="inherit"
              className="text-sm uppercase opacity-80"
              as="span"
            >
              sq ft
            </Typography>
          </div>
          <Typography
            variant="bodyBold"
            color="muted"
            className="text-right text-muted-foreground"
            as="span"
          >
            {max}+ sq ft
          </Typography>
        </div>
        <Slider
          min={min}
          max={max}
          step={step}
          value={[value]}
          onValueChange={(v) => {
            const next = Array.isArray(v) ? v[0] : v;
            if (typeof next === "number" && !Number.isNaN(next))
              onValueChange(next);
          }}
          className="w-full [&_[data-slot=slider-thumb]]:size-4 [&_[data-slot=slider-track]]:h-3 [&_[data-slot=slider-track]]:rounded-lg"
        />
      </div>
    </div>
  );
}

BudgetAreaSliderCard.displayName = "BudgetAreaSliderCard";

export { BudgetAreaSliderCard };

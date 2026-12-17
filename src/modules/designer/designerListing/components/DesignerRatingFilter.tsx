"use client";

import * as React from "react";

import { Star } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

type DesignerRatingFilterProps = {
  value: number;
  onChange: (value: number) => void;
  className?: string;
};

const ratingOptions = [4, 4.5, 5] as const;

function DesignerRatingFilter({
  value,
  onChange,
  className,
}: DesignerRatingFilterProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {ratingOptions.map((optionValue) => (
        <button
          key={optionValue}
          type="button"
          className={cn(
            "flex items-center gap-1 rounded-lg px-2 py-1.5 text-left transition-colors",
            optionValue === value ? "bg-primary/10" : "hover:bg-background",
          )}
          onClick={() => onChange(optionValue)}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index} className="inline-flex text-primary">
              <Icon
                icon={Star}
                size="sm"
                weight={index < Math.floor(optionValue) ? "fill" : "regular"}
                className="text-primary"
              />
            </span>
          ))}
          <Typography
            variant="caption"
            color="muted"
            className="pl-2 font-bold text-muted-foreground"
            as="span"
          >
            {optionValue.toFixed(1)}+
          </Typography>
        </button>
      ))}
    </div>
  );
}

DesignerRatingFilter.displayName = "DesignerRatingFilter";

export { DesignerRatingFilter };

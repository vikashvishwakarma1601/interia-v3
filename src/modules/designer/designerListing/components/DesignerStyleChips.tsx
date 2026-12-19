"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Typography, Button } from "@/components/ui";

type DesignerStyleChipsProps = {
  options: readonly string[];
  selectedValues: string[];
  onToggle: (style: string) => void;
  className?: string;
};

function DesignerStyleChips({
  options,
  selectedValues,
  onToggle,
  className,
}: DesignerStyleChipsProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option) => {
        const isOn = selectedValues.includes(option);

        return (
          <Button
            variant="plain"
            key={option}
            type="button"
            onClick={() => onToggle(option)}
            className={cn(
              "transition-colors",
              "rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors",
              isOn
                ? "bg-primary/90 text-white shadow-lg"
                : "bg-card text-foreground shadow-sm hover:shadow-md",
            )}
          >
            <Typography
              variant="caption"
              color="inherit"
              className={cn("font-bold", isOn ? "text-white" : "text-inherit")}
              as="span"
            >
              {option}
            </Typography>
          </Button>
        );
      })}
    </div>
  );
}

DesignerStyleChips.displayName = "DesignerStyleChips";

export { DesignerStyleChips };

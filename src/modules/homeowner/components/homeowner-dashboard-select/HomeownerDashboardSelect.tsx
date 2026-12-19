"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Select, type SelectOption, Label } from "@/components/ui";

export type HomeownerDashboardSelectProps = {
  id: string;
  /** Screen-reader only; paired with `id` on the trigger. */
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: readonly SelectOption[];
  className?: string;
  /** Tailwind min-width (e.g. `min-w-52`); avoids arbitrary pixel widths in screens. */
  minWidthClass?: string;
};

/** Compact Radix select for homeowner hub filter toolbars (saved designers, saved inspirations). */
function HomeownerDashboardSelect({
  id,
  label,
  value,
  onValueChange,
  options,
  className,
  minWidthClass = "min-w-48",
}: HomeownerDashboardSelectProps) {
  return (
    <div className={cn("w-full sm:w-auto", className)}>
      <Label htmlFor={id} className="sr-only">
        {label}
      </Label>
      <Select
        id={id}
        options={options as SelectOption[]}
        value={value}
        onValueChange={onValueChange}
        triggerClassName={cn(
          "h-10 min-h-0 rounded-xl px-4 text-sm font-bold text-foreground",
          minWidthClass,
        )}
      />
    </div>
  );
}

HomeownerDashboardSelect.displayName = "HomeownerDashboardSelect";

export { HomeownerDashboardSelect };

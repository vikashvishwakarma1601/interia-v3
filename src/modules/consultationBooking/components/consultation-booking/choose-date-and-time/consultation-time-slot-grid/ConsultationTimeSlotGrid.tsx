"use client";

import * as React from "react";

import { Clock } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

export interface ConsultationTimeSlotGridProps {
  /** Heading for the column, e.g. weekday label. */
  dayLabel: string;
  slots: string[];
  value: string | null;
  onValueChange: (slot: string) => void;
  className?: string;
}

function ConsultationTimeSlotGrid({
  dayLabel,
  slots,
  value,
  onValueChange,
  className,
}: ConsultationTimeSlotGridProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-sm flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-sm",
        className,
      )}
    >
      <Typography
        variant="headline4"
        color="default"
        className="text-foreground"
        as="h2"
      >
        Available times
      </Typography>
      <Typography variant="bodySmall" color="muted" as="p">
        {dayLabel}
      </Typography>

      <ul
        className="flex max-h-80 flex-col gap-2 overflow-y-auto pr-1"
        role="listbox"
        aria-label="Time slots"
      >
        {slots.map((slot) => {
          const selected = value === slot;
          return (
            <li key={slot} role="none">
              <Button
                variant="plain"
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => onValueChange(slot)}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-lg border-2 px-4 py-3 text-left transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                  selected
                    ? "border-primary bg-primary/5 text-primary-foreground"
                    : "border-border bg-muted/40 text-foreground hover:border-primary/30",
                )}
              >
                <span className="flex items-center gap-2">
                  <Icon
                    icon={Clock}
                    size="sm"
                    color="inherit"
                    className={
                      selected ? "text-primary" : "text-muted-foreground"
                    }
                  />
                  <Typography variant="bodySmallBold" as="span">
                    {slot}
                  </Typography>
                </span>
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

ConsultationTimeSlotGrid.displayName = "ConsultationTimeSlotGrid";

export { ConsultationTimeSlotGrid };

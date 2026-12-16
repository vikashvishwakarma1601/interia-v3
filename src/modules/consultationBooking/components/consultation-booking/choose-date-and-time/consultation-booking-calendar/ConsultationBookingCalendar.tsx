"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Typography } from "@/components/ui";
import { Calendar } from "@/components/ui/calendar";

export interface ConsultationBookingCalendarProps {
  /** Currently selected day. */
  selected?: Date;
  /** Called when the user picks a day. */
  onSelect?: (date: Date | undefined) => void;
  /** Month shown in the picker (controlled). */
  month?: Date;
  onMonthChange?: (month: Date) => void;
  /** Dates that cannot be booked. */
  disabledDates?: Date[];
  className?: string;
}

function matchDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function ConsultationBookingCalendar({
  selected,
  onSelect,
  month,
  onMonthChange,
  disabledDates = [],
  className,
}: ConsultationBookingCalendarProps) {
  const disabledMatcher = React.useCallback(
    (day: Date) => disabledDates.some((d) => matchDay(d, day)),
    [disabledDates],
  );

  return (
    <div
      className={cn(
        "flex w-full max-w-xl flex-col gap-6 rounded-xl border border-border bg-card p-6 shadow-sm",
        className,
      )}
    >
      <Typography
        variant="headline4"
        color="default"
        className="text-cta-dark"
        as="h2"
      >
        Select a date
      </Typography>

      <Calendar
        mode="single"
        selected={selected}
        onSelect={onSelect}
        month={month}
        onMonthChange={onMonthChange}
        disabled={disabledMatcher}
        showOutsideDays
        captionLayout="label"
        buttonVariant="ghost"
        className="w-full rounded-none bg-transparent p-0"
      />

      <div className="flex flex-wrap gap-6 border-t border-border pt-4">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-primary" aria-hidden />
          <Typography variant="caption" color="muted" as="span">
            Selected
          </Typography>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-slate-300" aria-hidden />
          <Typography variant="caption" color="muted" as="span">
            Unavailable
          </Typography>
        </div>
      </div>
    </div>
  );
}

ConsultationBookingCalendar.displayName = "ConsultationBookingCalendar";

export { ConsultationBookingCalendar };

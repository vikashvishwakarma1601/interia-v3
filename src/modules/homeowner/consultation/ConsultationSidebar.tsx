"use client";

import * as React from "react";

import { CaretLeft, CaretRight, ChatCircle } from "@/icons/phosphor";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import Link from "next/link";

import { cn } from "@/lib/utils";
import {
  CONSULTATION_CALENDAR_MONTH,
  CONSULTATION_CALENDAR_SELECTED_DAY,
} from "@/mocks/homeowner-consultation";
import {
  CONSULTATION_PRO_TIP,
  CONSULTATION_WEEKDAY_LABELS,
} from "@/modules/homeowner/consultation/constants";

import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

function useCalendarDays(cursor: Date) {
  return React.useMemo(() => {
    const monthStart = startOfMonth(cursor);
    const monthEnd = endOfMonth(cursor);
    const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    return eachDayOfInterval({ start: gridStart, end: gridEnd });
  }, [cursor]);
}

function chunkWeeks(days: Date[]): Date[][] {
  const weeks: Date[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

function ConsultationSidebar() {
  const initialSelected = React.useMemo(
    () =>
      new Date(
        CONSULTATION_CALENDAR_MONTH.getFullYear(),
        CONSULTATION_CALENDAR_MONTH.getMonth(),
        CONSULTATION_CALENDAR_SELECTED_DAY,
      ),
    [],
  );

  const [monthCursor, setMonthCursor] = React.useState(
    CONSULTATION_CALENDAR_MONTH,
  );
  const [selectedDate, setSelectedDate] = React.useState(initialSelected);

  const days = useCalendarDays(monthCursor);
  const weeks = chunkWeeks(days);

  return (
    <aside className="flex flex-col gap-6 lg:max-w-sm">
      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <Button
            variant="plain"
            type="button"
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
            aria-label="Previous month"
            onClick={() => setMonthCursor((d) => subMonths(d, 1))}
          >
            <Icon icon={CaretLeft} size="sm" />
          </Button>
          <Typography
            variant="bodySmallBold"
            className="text-foreground"
            as="p"
          >
            {format(monthCursor, "MMMM yyyy")}
          </Typography>
          <Button
            variant="plain"
            type="button"
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
            aria-label="Next month"
            onClick={() => setMonthCursor((d) => addMonths(d, 1))}
          >
            <Icon icon={CaretRight} size="sm" />
          </Button>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-y-1 text-center">
          {CONSULTATION_WEEKDAY_LABELS.map((d) => (
            <div
              key={d}
              className="pb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              {d}
            </div>
          ))}
        </div>

        <div className="space-y-1">
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-1">
              {week.map((day) => {
                const inMonth = isSameMonth(day, monthCursor);
                const isSelected = isSameDay(day, selectedDate);
                return (
                  <Button
                    variant="plain"
                    key={day.toISOString()}
                    type="button"
                    onClick={() => {
                      setSelectedDate(day);
                      setMonthCursor(startOfMonth(day));
                    }}
                    className={cn(
                      "flex h-9 items-center justify-center rounded-full text-sm font-medium transition-colors",
                      !inMonth && "text-muted-foreground/60",
                      inMonth &&
                        !isSelected &&
                        "text-foreground hover:bg-muted",
                      isSelected && "bg-primary text-white shadow-sm",
                    )}
                  >
                    {format(day, "d")}
                  </Button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-primary/6 p-5 shadow-sm">
        <Typography variant="bodySmallBold" className="text-primary" as="p">
          Pro tip
        </Typography>
        <Typography
          variant="bodySmall"
          color="muted"
          className="mt-2 text-pretty text-muted-foreground"
          as="p"
        >
          Mention your floor plan when you meet{" "}
          {CONSULTATION_PRO_TIP.designerFirstName} — it helps architects prep
          faster.
        </Typography>
      </div>

      <div className="rounded-2xl border border-border bg-primary p-6 text-white shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card/10 text-sm font-bold">
            G
          </div>
          <div className="min-w-0">
            <Typography variant="bodySmallBold" className="text-white" as="p">
              Google Calendar
            </Typography>
            <Typography variant="caption" className="mt-1 text-white/70" as="p">
              Sync consultations to your personal calendar so you never miss a
              slot.
            </Typography>
          </div>
        </div>
        <Button
          variant="secondary"
          size="md"
          fullWidth
          className="mt-5 rounded-xl border-0 bg-card text-primary-foreground hover:bg-card/90"
          type="button"
          onClick={() => {
            window.open(
              "https://calendar.google.com",
              "_blank",
              "noopener,noreferrer",
            );
          }}
        >
          Connect account
        </Button>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <Typography variant="bodySmallBold" className="text-foreground" as="p">
          Need help rescheduling?
        </Typography>
        <Typography
          variant="bodySmall"
          color="muted"
          className="mt-2 text-pretty"
          as="p"
        >
          Our concierge can move meetings on your behalf or suggest alternate
          designers.
        </Typography>
        <Link
          href="/homeowner/messages"
          className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80"
        >
          <Icon icon={ChatCircle} size="sm" />
          Chat with Concierge
        </Link>
      </div>
    </aside>
  );
}

ConsultationSidebar.displayName = "ConsultationSidebar";

export { ConsultationSidebar };

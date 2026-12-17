"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Typography } from "@/components/ui";

export interface ConsultationOrderLine {
  label: string;
  amountLabel: string;
}

export interface ConsultationOrderSummaryProps {
  title?: string;
  lines: ConsultationOrderLine[];
  totalLabel: string;
  totalAmountLabel: string;
  className?: string;
}

function ConsultationOrderSummary({
  title = "Payment summary",
  lines,
  totalLabel,
  totalAmountLabel,
  className,
}: ConsultationOrderSummaryProps) {
  return (
    <aside
      className={cn(
        "flex w-full flex-col gap-6 rounded-xl border border-border bg-card p-6 shadow-md",
        className,
      )}
    >
      <Typography
        variant="headline4"
        color="default"
        className="text-foreground"
        as="h2"
      >
        {title}
      </Typography>

      <ul className="flex flex-col gap-4">
        {lines.map((line) => (
          <li
            key={line.label}
            className="flex items-baseline justify-between gap-4"
          >
            <Typography variant="bodySmall" color="muted" as="span">
              {line.label}
            </Typography>
            <Typography
              variant="bodySmallBold"
              className="tabular-nums text-foreground"
              as="span"
            >
              {line.amountLabel}
            </Typography>
          </li>
        ))}
      </ul>

      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-4">
        <Typography
          variant="subtitle2"
          color="default"
          className="font-semibold text-foreground"
          as="span"
        >
          {totalLabel}
        </Typography>
        <Typography
          variant="headline3"
          color="primary"
          className="tabular-nums"
          as="span"
        >
          {totalAmountLabel}
        </Typography>
      </div>
    </aside>
  );
}

ConsultationOrderSummary.displayName = "ConsultationOrderSummary";

export { ConsultationOrderSummary };

"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Typography, Button } from "@/components/ui";

export interface ConsultationScheduleSummaryCardProps {
  serviceName: string;
  durationLabel: string;
  priceLabel: string;
  onPayLaterClick?: () => void;
  className?: string;
}

function ConsultationScheduleSummaryCard({
  serviceName,
  durationLabel,
  priceLabel,
  onPayLaterClick,
  className,
}: ConsultationScheduleSummaryCardProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-sm",
        className,
      )}
    >
      <Typography
        variant="bodySmallBold"
        color="default"
        className="text-foreground"
        as="p"
      >
        Booking summary
      </Typography>
      <div className="flex flex-col gap-1 border-b border-border pb-4">
        <Typography variant="bodySmall" color="muted" as="span">
          {serviceName}
        </Typography>
        <Typography variant="caption" color="muted" as="span">
          {durationLabel}
        </Typography>
      </div>
      <div className="flex items-baseline justify-between gap-4">
        <Typography variant="headline4" color="primary" as="span">
          {priceLabel}
        </Typography>
        {onPayLaterClick ? (
          <Button
            variant="plain"
            type="button"
            onClick={onPayLaterClick}
            className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Pay later
          </Button>
        ) : null}
      </div>
    </div>
  );
}

ConsultationScheduleSummaryCard.displayName = "ConsultationScheduleSummaryCard";

export { ConsultationScheduleSummaryCard };

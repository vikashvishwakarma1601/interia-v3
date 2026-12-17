"use client";

import * as React from "react";

import { Star } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import type { DesignerReviewsSummaryBlock } from "@/modules/designer/designerProfile/types";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface DesignerReviewsRatingOverviewProps {
  summary: DesignerReviewsSummaryBlock;
  className?: string;
}

function DesignerReviewsRatingOverview({
  summary,
  className,
}: DesignerReviewsRatingOverviewProps) {
  const filled = Math.round(summary.averageRating);
  const breakdownOrdered = [...summary.breakdown].sort(
    (a, b) => b.stars - a.stars,
  );

  return (
    <div className={cn("grid grid-cols-1 gap-8 lg:grid-cols-3", className)}>
      <div className="flex flex-col items-center justify-center rounded-xl border border-primary/10 bg-card px-8 py-10 text-center shadow-sm">
        <Typography
          variant="headline1"
          color="default"
          className="font-normal text-7xl leading-none text-foreground"
          as="p"
        >
          {summary.averageRating.toFixed(1)}
        </Typography>
        <div className="mt-2 flex justify-center gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <Icon
              key={i}
              icon={Star}
              size="md"
              color="primary"
              weight={i < filled ? "fill" : "regular"}
              className={i >= filled ? "text-primary/30" : undefined}
            />
          ))}
        </div>
        <Typography
          variant="bodySmallMedium"
          color="muted"
          className="mt-3 text-muted-foreground"
          as="p"
        >
          Based on {summary.totalReviewCount} verified reviews
        </Typography>
      </div>

      <div className="flex flex-col justify-center gap-3 rounded-xl border border-primary/10 bg-card p-8 shadow-sm lg:col-span-2">
        {breakdownOrdered.map((row) => (
          <div
            key={row.stars}
            className="grid grid-cols-[1.25rem_minmax(0,1fr)_2.5rem] items-center gap-4"
          >
            <Typography
              variant="bodySmallBold"
              color="default"
              className="text-foreground"
              as="span"
            >
              {row.stars}
            </Typography>
            <div className="h-2.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-300"
                style={{ width: `${row.percent}%` }}
              />
            </div>
            <Typography
              variant="caption"
              color="muted"
              className="text-right text-muted-foreground"
              as="span"
            >
              {row.percent}%
            </Typography>
          </div>
        ))}
      </div>
    </div>
  );
}

DesignerReviewsRatingOverview.displayName = "DesignerReviewsRatingOverview";

export { DesignerReviewsRatingOverview };

"use client";

import * as React from "react";

import { ChartLineUp } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import type { DesignerPerformanceMetricItem } from "@/modules/designer/designerProfile/types";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface DesignerReviewsPerformanceMetricsProps {
  metrics: DesignerPerformanceMetricItem[];
  className?: string;
}

function DesignerReviewsPerformanceMetrics({
  metrics,
  className,
}: DesignerReviewsPerformanceMetricsProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex items-center gap-2">
        <Icon
          icon={ChartLineUp}
          size="md"
          color="primary"
          className="text-primary"
        />
        <Typography
          variant="headline3"
          color="default"
          className="text-xl font-bold text-foreground"
          as="h2"
        >
          Performance Metrics
        </Typography>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="flex flex-col gap-1 rounded-xl border border-primary/10 bg-card p-6 shadow-sm"
          >
            <Typography
              variant="bodySmallMedium"
              color="muted"
              className="font-semibold uppercase tracking-wide text-muted-foreground"
              as="p"
            >
              {m.label}
            </Typography>
            <Typography
              variant="headline2"
              color="default"
              className="font-normal text-3xl text-foreground"
              as="p"
            >
              {m.value}
            </Typography>
          </div>
        ))}
      </div>
    </div>
  );
}

DesignerReviewsPerformanceMetrics.displayName =
  "DesignerReviewsPerformanceMetrics";

export { DesignerReviewsPerformanceMetrics };

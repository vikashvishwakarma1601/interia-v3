"use client";

import * as React from "react";

import {
  PROFESSIONAL_DASHBOARD_MONTHLY_BARS,
  PROFESSIONAL_DASHBOARD_WEEKLY_BARS,
} from "@/mocks/professional";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioChartBar } from "@/modules/professional/components/StudioChartBar";
import { StudioSectionHeading } from "@/modules/professional/components/StudioSectionHeading";
import {
  PROFESSIONAL_CHART_AXIS_LABELS,
  PROFESSIONAL_CHART_PERIODS,
  PROFESSIONAL_SECTION_COPY,
} from "@/modules/professional/constants";
import { Select } from "@/components/ui";

function ProfessionalPipelineChart() {
  const [period, setPeriod] = React.useState<"weekly" | "monthly">("weekly");
  const bars =
    period === "weekly"
      ? PROFESSIONAL_DASHBOARD_WEEKLY_BARS
      : PROFESSIONAL_DASHBOARD_MONTHLY_BARS;

  return (
    <StudioCard className="flex flex-col justify-between gap-5 p-5 md:p-6 lg:col-span-8">
      <StudioSectionHeading
        title={PROFESSIONAL_SECTION_COPY.pipelineChart}
        action={
          <Select
            id="chart-period-select"
            aria-label={PROFESSIONAL_SECTION_COPY.chartPeriodAriaLabel}
            value={period}
            onValueChange={(value) =>
              setPeriod(value === "monthly" ? "monthly" : "weekly")
            }
            options={PROFESSIONAL_CHART_PERIODS.map((option) => ({
              value: option.id,
              label: option.label,
            }))}
            triggerClassName="h-auto min-h-0 rounded-full border border-outline-variant bg-surface-container-low py-1.5 pr-8 pl-3.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground hover:bg-surface-container-low focus:border-primary"
          />
        }
      />

      <div className="flex items-end gap-4 pt-6">
        <div className="hidden h-44 flex-col justify-between pb-6 font-sans text-xs leading-4 text-muted-foreground tabular-nums sm:flex">
          {PROFESSIONAL_CHART_AXIS_LABELS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div
          id="activity-bars"
          className="grid h-44 flex-1 grid-cols-7 items-end gap-2 sm:gap-4"
        >
          {bars.map((bar) => (
            <StudioChartBar
              key={bar.day}
              day={bar.day}
              heightClass={bar.heightClass}
              emphasized={bar.emphasized}
              outlined={bar.outlined}
              tooltipAmount={bar.tooltipAmount}
              tooltipDetail={bar.tooltipDetail}
            />
          ))}
        </div>
      </div>
    </StudioCard>
  );
}

ProfessionalPipelineChart.displayName = "ProfessionalPipelineChart";

export { ProfessionalPipelineChart };

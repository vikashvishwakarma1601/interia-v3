"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Typography } from "@/components/ui";

interface DesignerProfileQuickStat {
  value: string;
  label: string;
}

interface DesignerProfileQuickStatsProps {
  stats: DesignerProfileQuickStat[];
  className?: string;
}

function DesignerProfileQuickStats({
  stats,
  className,
}: DesignerProfileQuickStatsProps) {
  return (
    <div
      className={cn("grid grid-cols-2 gap-4 py-8 lg:grid-cols-4", className)}
    >
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex flex-col items-center justify-center rounded-2xl border border-primary/5 bg-white p-6 text-center"
        >
          <Typography
            variant="headline2"
            color="primary"
            className="font-extrabold text-3xl leading-9 text-primary"
            as="p"
          >
            {s.value}
          </Typography>
          <Typography
            variant="bodySmallMedium"
            color="default"
            className="mt-1 uppercase opacity-60 tracking-widest text-slate-900"
            as="p"
          >
            {s.label}
          </Typography>
        </div>
      ))}
    </div>
  );
}

DesignerProfileQuickStats.displayName = "DesignerProfileQuickStats";

export { DesignerProfileQuickStats };
export type { DesignerProfileQuickStat };

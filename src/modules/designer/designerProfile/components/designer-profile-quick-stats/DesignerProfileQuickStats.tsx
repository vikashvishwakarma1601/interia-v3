"use client";

import * as React from "react";

import { Star } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import type { DesignerProfileStatBlock } from "@/modules/designer/designerProfile/types";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui/typography/typography";

interface DesignerProfileQuickStatsProps {
  stats: DesignerProfileStatBlock[];
  className?: string;
}

function DesignerProfileQuickStats({
  stats,
  className,
}: DesignerProfileQuickStatsProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4 border-y border-border py-5 tabular-nums sm:grid-cols-4",
        className,
      )}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1">
          <Typography variant="overline" color="muted" as="span">
            {stat.label}
          </Typography>
          <Typography
            variant="headline4"
            as="span"
            className="inline-flex items-center gap-1"
          >
            {stat.showStar ? (
              <Icon icon={Star} size="sm" weight="fill" color="primary" />
            ) : null}
            {stat.value}
          </Typography>
        </div>
      ))}
    </div>
  );
}

DesignerProfileQuickStats.displayName = "DesignerProfileQuickStats";

type DesignerProfileQuickStat = DesignerProfileStatBlock;

export { DesignerProfileQuickStats };
export type { DesignerProfileQuickStat };

"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Typography } from "@/components/ui";

interface DashboardSecuritySettingRowProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  action: React.ReactNode;
  className?: string;
}

function DashboardSecuritySettingRow({
  icon,
  title,
  subtitle,
  action,
  className,
}: DashboardSecuritySettingRowProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-[17px] shadow-sm",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-input">
          {icon}
        </div>
        <div className="min-w-0">
          <Typography
            variant="bodySmallBold"
            color="default"
            className="text-foreground"
            as="p"
          >
            {title}
          </Typography>
          <Typography
            variant="caption"
            color="muted"
            className="text-muted-foreground"
            as="p"
          >
            {subtitle}
          </Typography>
        </div>
      </div>
      <div className="shrink-0">{action}</div>
    </div>
  );
}

DashboardSecuritySettingRow.displayName = "DashboardSecuritySettingRow";

export { DashboardSecuritySettingRow };
export type { DashboardSecuritySettingRowProps };

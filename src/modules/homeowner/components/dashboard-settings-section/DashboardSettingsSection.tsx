"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Typography } from "@/components/ui";

interface DashboardSettingsSectionProps {
  title: string;
  description: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

function DashboardSettingsSection({
  title,
  description,
  children,
  className,
}: DashboardSettingsSectionProps) {
  return (
    <section
      className={cn(
        "grid w-full gap-8 lg:grid-cols-[minmax(0,234px)_minmax(0,1fr)] lg:gap-12",
        className,
      )}
    >
      <div className="flex max-w-sm flex-col gap-1.5 lg:gap-1.5">
        <Typography
          variant="headline4"
          color="default"
          className="text-foreground"
          as="h2"
        >
          {title}
        </Typography>
        <Typography
          variant="bodySmall"
          color="muted"
          className="text-muted-foreground"
        >
          {description}
        </Typography>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

DashboardSettingsSection.displayName = "DashboardSettingsSection";

export { DashboardSettingsSection };
export type { DashboardSettingsSectionProps };

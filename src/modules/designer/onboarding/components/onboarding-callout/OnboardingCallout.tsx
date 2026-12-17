"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Icon, type IconProps } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface OnboardingCalloutProps {
  icon: IconProps["icon"];
  title?: string;
  children: React.ReactNode;
  /** Compact inline tip (Figma “Info Tip”) vs larger privacy card */
  density?: "compact" | "comfortable";
  className?: string;
}

function OnboardingCallout({
  icon,
  title,
  children,
  density = "compact",
  className,
}: OnboardingCalloutProps) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-2xl border border-primary/10 bg-primary/5",
        density === "compact" ? "p-4" : "p-6",
        className,
      )}
    >
      <div className="shrink-0 pt-0.5">
        <Icon icon={icon} size="md" color="inherit" className="text-primary" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? (
          <Typography
            variant="bodySmallBold"
            color="default"
            className="text-foreground"
          >
            {title}
          </Typography>
        ) : null}
        <Typography
          variant="caption"
          color="muted"
          className="text-muted-foreground leading-relaxed"
        >
          {children}
        </Typography>
      </div>
    </div>
  );
}

OnboardingCallout.displayName = "OnboardingCallout";

export { OnboardingCallout };
export type { OnboardingCalloutProps };

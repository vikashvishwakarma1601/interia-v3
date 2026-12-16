"use client";

import * as React from "react";

import { Info, ShieldCheck, Lock } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

const variantStyles = {
  info: {
    container: "bg-primary/5 border-primary/20",
    icon: Info,
    iconClass: "text-primary",
  },
  success: {
    container: "bg-emerald-50 border-emerald-200",
    icon: ShieldCheck,
    iconClass: "text-emerald-600",
  },
  security: {
    container: "bg-teal-50 border-teal-200",
    icon: Lock,
    iconClass: "text-teal-600",
  },
} as const;

interface InfoCardProps {
  variant?: keyof typeof variantStyles;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

function InfoCard({
  variant = "info",
  title,
  description,
  action,
  className,
}: InfoCardProps) {
  const styles = variantStyles[variant];

  return (
    <div
      className={cn(
        "flex gap-3 rounded-xl border p-4",
        styles.container,
        className,
      )}
    >
      <div className="shrink-0 pt-0.5">
        <Icon
          icon={styles.icon}
          size="md"
          color="inherit"
          className={styles.iconClass}
        />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <Typography variant="bodySmallBold" color="default">
          {title}
        </Typography>
        <Typography variant="caption" color="muted">
          {description}
        </Typography>
        {action}
      </div>
    </div>
  );
}

InfoCard.displayName = "InfoCard";

export { InfoCard };
export type { InfoCardProps };

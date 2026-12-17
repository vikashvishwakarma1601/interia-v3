"use client";

import * as React from "react";

import { CheckCircle, Clock, Circle } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Badge, Typography } from "@/components/ui";

type VerificationStatus = "approved" | "pending" | "not_started";

const statusConfig = {
  approved: {
    icon: CheckCircle,
    iconColor: "text-success" as const,
    badgeVariant: "success" as const,
    label: "APPROVED",
  },
  pending: {
    icon: Clock,
    iconColor: "text-amber-500" as const,
    badgeVariant: "warning" as const,
    label: "PENDING REVIEW",
  },
  not_started: {
    icon: Circle,
    iconColor: "text-muted-foreground/60" as const,
    badgeVariant: "default" as const,
    label: "NOT STARTED",
  },
} as const;

interface VerificationChecklistItemProps {
  title: string;
  status: VerificationStatus;
  className?: string;
}

function VerificationChecklistItem({
  title,
  status,
  className,
}: VerificationChecklistItemProps) {
  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <Icon
          icon={config.icon}
          size="lg"
          color="inherit"
          className={config.iconColor}
          weight="fill"
        />
        <Typography variant="bodySmallMedium" color="default">
          {title}
        </Typography>
      </div>
      <Badge variant={config.badgeVariant} size="sm">
        {config.label}
      </Badge>
    </div>
  );
}

VerificationChecklistItem.displayName = "VerificationChecklistItem";

export { VerificationChecklistItem };
export type { VerificationChecklistItemProps, VerificationStatus };

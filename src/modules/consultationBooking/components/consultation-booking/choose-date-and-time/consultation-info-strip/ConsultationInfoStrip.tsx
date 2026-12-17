"use client";

import * as React from "react";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

export interface ConsultationInfoItem {
  icon: PhosphorIcon;
  title: string;
  description: string;
}

export interface ConsultationInfoStripProps {
  items: ConsultationInfoItem[];
  className?: string;
}

function ConsultationInfoStrip({
  items,
  className,
}: ConsultationInfoStripProps) {
  return (
    <div
      className={cn(
        "grid w-full gap-8 border-t border-border pt-8 md:grid-cols-3",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.title} className="flex gap-4">
          <Icon
            icon={item.icon}
            size="md"
            color="inherit"
            className="mt-0.5 text-primary"
          />
          <div className="flex min-w-0 flex-col gap-1">
            <Typography
              variant="bodySmallBold"
              color="default"
              className="text-foreground"
              as="span"
            >
              {item.title}
            </Typography>
            <Typography
              variant="caption"
              color="muted"
              className="text-muted-foreground"
              as="span"
            >
              {item.description}
            </Typography>
          </div>
        </div>
      ))}
    </div>
  );
}

ConsultationInfoStrip.displayName = "ConsultationInfoStrip";

export { ConsultationInfoStrip };

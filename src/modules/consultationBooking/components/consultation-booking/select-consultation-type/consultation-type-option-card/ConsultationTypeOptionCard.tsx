"use client";

import * as React from "react";

import type { Icon as PhosphorIcon } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

export interface ConsultationTypeOptionCardProps {
  id: string;
  title: string;
  description: string;
  priceLabel: string;
  durationLabel: string;
  icon: PhosphorIcon;
  selected: boolean;
  onSelect: (id: string) => void;
  className?: string;
}

function ConsultationTypeOptionCard({
  id,
  title,
  description,
  priceLabel,
  durationLabel,
  icon,
  selected,
  onSelect,
  className,
}: ConsultationTypeOptionCardProps) {
  return (
    <Button
      variant="plain"
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onSelect(id)}
      className={cn(
        "flex w-full min-h-24 cursor-pointer items-stretch gap-4 rounded-xl border-2 bg-card p-5 text-left transition-colors",
        "hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        selected
          ? "border-primary shadow-md shadow-primary/10"
          : "border-border",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-14 shrink-0 items-center justify-center rounded-xl",
          selected ? "bg-primary/15" : "bg-muted",
        )}
      >
        <Icon icon={icon} size="lg" color="inherit" className="text-primary" />
      </span>

      <span className="flex min-w-0 flex-1 flex-col justify-center gap-1">
        <Typography
          variant="bodySmallBold"
          color="default"
          className="text-foreground"
          as="span"
        >
          {title}
        </Typography>
        <Typography
          variant="bodySmall"
          color="muted"
          className="text-muted-foreground"
          as="span"
        >
          {description}
        </Typography>
      </span>

      <span className="flex shrink-0 flex-col items-end justify-center gap-1 text-right">
        <Typography
          variant="headline4"
          color="primary"
          className="text-xl leading-7"
          as="span"
        >
          {priceLabel}
        </Typography>
        <Typography
          variant="caption"
          color="muted"
          className="font-semibold uppercase tracking-wider text-muted-foreground"
          as="span"
        >
          {durationLabel}
        </Typography>
      </span>

      <span
        className={cn(
          "mt-2 flex size-6 shrink-0 items-center justify-center rounded-full border-2",
          selected ? "border-primary bg-primary" : "border-border bg-card",
        )}
        aria-hidden
      >
        {selected ? <span className="size-2.5 rounded-full bg-card" /> : null}
      </span>
    </Button>
  );
}

ConsultationTypeOptionCard.displayName = "ConsultationTypeOptionCard";

export { ConsultationTypeOptionCard };

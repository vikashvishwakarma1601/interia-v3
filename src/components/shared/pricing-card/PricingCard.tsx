"use client";

import * as React from "react";

import { Check } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Button, Badge, Typography } from "@/components/ui";

interface PricingCardProps {
  tier: string;
  name: string;
  price: number;
  period?: string;
  features: string[];
  buttonLabel: string;
  onSelect?: () => void;
  isPopular?: boolean;
  className?: string;
}

function PricingCard({
  tier,
  name,
  price,
  period = "/month",
  features,
  buttonLabel,
  onSelect,
  isPopular = false,
  className,
}: PricingCardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col gap-5 rounded-2xl border p-6",
        isPopular
          ? "border-2 border-success bg-card shadow-lg"
          : "border-border bg-card",
        className,
      )}
    >
      {isPopular && (
        <Badge
          variant="success"
          size="sm"
          className="absolute -top-2.5 left-1/2 -translate-x-1/2"
        >
          MOST POPULAR
        </Badge>
      )}

      <div className="flex flex-col gap-1">
        <Typography variant="overline" color="muted">
          {tier}
        </Typography>
        <Typography variant="headline4" color="default">
          {name}
        </Typography>
      </div>

      <div className="flex items-baseline gap-0.5">
        <Typography variant="headline2" color="default" as="span">
          ${price}
        </Typography>
        <Typography variant="bodySmall" color="muted" as="span">
          {period}
        </Typography>
      </div>

      {isPopular ? (
        <Button
          variant="plain"
          type="button"
          onClick={onSelect}
          className="w-full cursor-pointer rounded-lg bg-success px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-hover"
        >
          {buttonLabel}
        </Button>
      ) : (
        <Button variant="outline" fullWidth onClick={onSelect}>
          {buttonLabel}
        </Button>
      )}

      <ul className="flex flex-col gap-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Icon
              icon={Check}
              size="sm"
              color="inherit"
              className={cn(
                "mt-0.5",
                isPopular ? "text-success" : "text-muted-foreground",
              )}
            />
            <Typography variant="bodySmall" color="default">
              {feature}
            </Typography>
          </li>
        ))}
      </ul>
    </div>
  );
}

PricingCard.displayName = "PricingCard";

export { PricingCard };
export type { PricingCardProps };

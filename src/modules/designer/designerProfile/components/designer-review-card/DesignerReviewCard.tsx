"use client";

import * as React from "react";

import { Star } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Card } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography/typography";

interface DesignerReviewCardProps {
  reviewerName: string;
  reviewerInitials: string;
  rating: number;
  dateLabel: string;
  /** Shown as `date • project` when set (Figma review meta). */
  projectName?: string;
  comment: string;
  /** `about` = profile About-tab preview. `quote` = short public review. */
  variant?: "default" | "about" | "quote";
  className?: string;
}

function DesignerReviewCard({
  reviewerName,
  reviewerInitials,
  rating,
  dateLabel,
  projectName,
  comment,
  variant = "default",
  className,
}: DesignerReviewCardProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(rating));

  if (variant === "quote") {
    return (
      <Card
        className={cn("h-full gap-3 bg-secondary p-4 shadow-none", className)}
      >
        <div className="flex items-center gap-1 text-primary">
          <Icon icon={Star} size="sm" weight="fill" color="primary" />
          <Typography variant="label" as="span" className="tabular-nums">
            {rating.toFixed(1)}
          </Typography>
        </div>
        <Typography as="p" variant="bodySmall" className="text-pretty">
          “{comment}”
        </Typography>
        <Typography
          as="span"
          variant="caption"
          color="muted"
          className="mt-auto"
        >
          {projectName ? `${reviewerName} · ${projectName}` : reviewerName}
        </Typography>
      </Card>
    );
  }

  if (variant === "about") {
    return (
      <article
        className={cn(
          "flex flex-col gap-4 rounded-2xl border border-primary/5 bg-card p-6",
          className,
        )}
      >
        <div className="flex items-center gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/20">
            <Typography
              variant="bodyBold"
              color="primary"
              className="font-bold text-primary"
              as="span"
            >
              {reviewerInitials}
            </Typography>
          </div>
          <div className="min-w-0 flex-1">
            <Typography
              variant="bodyBold"
              color="default"
              className="font-bold text-foreground"
              as="p"
            >
              {reviewerName}
            </Typography>
            <div className="mt-0.5 flex gap-0.5">
              {stars.map((on, i) => (
                <Icon
                  key={i}
                  icon={Star}
                  size="sm"
                  color="primary"
                  weight={on ? "fill" : "regular"}
                  className={cn(!on && "text-primary/25")}
                />
              ))}
            </div>
          </div>
          <Typography
            variant="caption"
            color="default"
            className="shrink-0 text-foreground opacity-50"
            as="p"
          >
            {dateLabel}
          </Typography>
        </div>
        <Typography
          variant="body"
          color="muted"
          className="text-base leading-6 text-muted-foreground"
          as="p"
        >
          {comment}
        </Typography>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-2xl border border-primary/5 bg-card p-6",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex size-10 items-center justify-center rounded-full bg-primary/20">
          <Typography
            variant="bodyBold"
            color="primary"
            className="font-bold text-primary"
            as="span"
          >
            {reviewerInitials}
          </Typography>
        </div>
        <div className="min-w-0 flex-1">
          <Typography
            variant="bodyBold"
            color="default"
            className="font-bold text-foreground"
            as="p"
          >
            {reviewerName}
          </Typography>
          <Typography
            variant="caption"
            color="muted"
            className="mt-0.5 text-muted-foreground"
            as="p"
          >
            {projectName ? `${dateLabel} • ${projectName}` : dateLabel}
          </Typography>
          <div className="mt-1 flex gap-0.5">
            {stars.map((on, i) => (
              <Icon
                key={i}
                icon={Star}
                size="sm"
                color="primary"
                weight={on ? "fill" : "regular"}
                className={cn(!on && "text-primary/25")}
              />
            ))}
          </div>
        </div>
      </div>
      <Typography
        variant="body"
        color="muted"
        className="text-muted-foreground"
        as="p"
      >
        {comment}
      </Typography>
    </article>
  );
}

DesignerReviewCard.displayName = "DesignerReviewCard";

export { DesignerReviewCard };

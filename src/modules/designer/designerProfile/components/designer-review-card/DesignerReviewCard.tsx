"use client";

import * as React from "react";

import { Star } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface DesignerReviewCardProps {
  reviewerName: string;
  reviewerInitials: string;
  rating: number;
  dateLabel: string;
  /** Shown as `date • project` when set (Figma review meta). */
  projectName?: string;
  comment: string;
  /** `about` = profile About-tab preview: avatar, name, stars under name, date right-aligned. */
  variant?: "default" | "about";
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

  if (variant === "about") {
    return (
      <article
        className={cn(
          "flex flex-col gap-4 rounded-2xl border border-primary/5 bg-white p-6",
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
              className="font-bold text-slate-900"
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
            className="shrink-0 text-slate-900 opacity-50"
            as="p"
          >
            {dateLabel}
          </Typography>
        </div>
        <Typography
          variant="body"
          color="muted"
          className="text-base leading-6 text-slate-600"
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
        "flex flex-col gap-4 rounded-2xl border border-primary/5 bg-white p-6",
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
            className="font-bold text-slate-900"
            as="p"
          >
            {reviewerName}
          </Typography>
          <Typography
            variant="caption"
            color="muted"
            className="mt-0.5 text-slate-500"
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
        className="text-slate-600"
        as="p"
      >
        {comment}
      </Typography>
    </article>
  );
}

DesignerReviewCard.displayName = "DesignerReviewCard";

export { DesignerReviewCard };

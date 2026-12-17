"use client";

import * as React from "react";

import { Star } from "@phosphor-icons/react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import type { DesignerProfileReviewItem } from "@/modules/designer/designerProfile/types";

import { Avatar } from "@/components/shared/avatar/avatar";
import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface DesignerFeedbackExpandedCardProps {
  review: DesignerProfileReviewItem;
  className?: string;
}

function DesignerFeedbackExpandedCard({
  review,
  className,
}: DesignerFeedbackExpandedCardProps) {
  const stars = Array.from(
    { length: 5 },
    (_, i) => i < Math.round(review.rating),
  );
  const images = review.imageUrls ?? [];

  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-primary/10 bg-card shadow-sm",
        className,
      )}
    >
      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar
              src={review.reviewerAvatarUrl}
              alt={review.reviewerName}
              fallback={review.reviewerInitials}
              size="lg"
              className="size-12 shrink-0"
            />
            <div className="min-w-0">
              <Typography
                variant="bodyBold"
                color="default"
                className="font-bold text-foreground"
                as="p"
              >
                {review.reviewerName}
              </Typography>
              <Typography
                variant="caption"
                color="muted"
                className="text-muted-foreground"
                as="p"
              >
                {review.dateLabel} • {review.projectName}
              </Typography>
            </div>
          </div>
          <div className="flex shrink-0 gap-0.5">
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
          variant="body"
          color="muted"
          className="leading-relaxed text-muted-foreground"
          as="p"
        >
          {review.comment}
        </Typography>
      </div>
      {images.length > 0 ? (
        <div
          className={cn(
            "grid gap-4 px-6 pb-6 pt-0",
            images.length >= 3
              ? "grid-cols-1 sm:grid-cols-3"
              : "grid-cols-1 sm:grid-cols-2",
          )}
        >
          {images.map((src, idx) => (
            <div
              key={`${review.id}-img-${idx}`}
              className="relative aspect-square overflow-hidden rounded-lg border border-primary/5 sm:aspect-4/3"
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      ) : null}
    </article>
  );
}

DesignerFeedbackExpandedCard.displayName = "DesignerFeedbackExpandedCard";

export { DesignerFeedbackExpandedCard };

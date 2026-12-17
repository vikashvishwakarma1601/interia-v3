"use client";

import * as React from "react";

import { CalendarBlank } from "@phosphor-icons/react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { StarRating } from "@/components/shared/star-rating/StarRating";
import { Typography } from "@/components/ui";

export interface ConsultationReviewBookingCardProps {
  imageSrc: string;
  imageAlt: string;
  dateTimeLabel: string;
  expertName: string;
  expertSubtitle: string;
  rating: number;
  reviewCountLabel: string;
  className?: string;
}

function ConsultationReviewBookingCard({
  imageSrc,
  imageAlt,
  dateTimeLabel,
  expertName,
  expertSubtitle,
  rating,
  reviewCountLabel,
  className,
}: ConsultationReviewBookingCardProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:flex-row",
        className,
      )}
    >
      <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-lg sm:aspect-auto sm:h-32 sm:w-52">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 208px"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon
            icon={CalendarBlank}
            size="sm"
            color="inherit"
            className="text-primary"
          />
          <Typography variant="bodySmall" color="muted" as="span">
            {dateTimeLabel}
          </Typography>
        </div>

        <Typography
          variant="headline3"
          color="default"
          className="text-foreground"
          as="h3"
        >
          {expertName}
        </Typography>

        <Typography variant="bodySmall" color="muted" as="p">
          {expertSubtitle}
        </Typography>

        <div className="flex flex-wrap items-center gap-2">
          <StarRating rating={rating} showValue size="sm" />
          <Typography variant="caption" color="muted" as="span">
            {reviewCountLabel}
          </Typography>
        </div>
      </div>
    </div>
  );
}

ConsultationReviewBookingCard.displayName = "ConsultationReviewBookingCard";

export { ConsultationReviewBookingCard };

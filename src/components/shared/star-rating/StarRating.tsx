"use client";

import * as React from "react";

import { Star } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
}

const starSizeMap = {
  sm: "sm" as const,
  md: "md" as const,
  lg: "lg" as const,
};

function StarRating({
  rating,
  maxStars = 5,
  size = "md",
  showValue = false,
  className,
}: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {Array.from({ length: maxStars }, (_, i) => {
        const filled = i < Math.floor(rating);
        const halfFilled = !filled && i < rating;

        return (
          <Icon
            key={i}
            icon={Star}
            size={starSizeMap[size]}
            weight={filled || halfFilled ? "fill" : "regular"}
            color="inherit"
            className={cn(
              filled || halfFilled
                ? "text-amber-400"
                : "text-muted-foreground/60",
            )}
          />
        );
      })}
      {showValue && (
        <span className="ml-1 text-sm font-medium text-foreground">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}

StarRating.displayName = "StarRating";

export { StarRating };
export type { StarRatingProps };

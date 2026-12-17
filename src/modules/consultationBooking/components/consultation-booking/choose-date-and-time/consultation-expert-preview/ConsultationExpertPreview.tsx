"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Avatar } from "@/components/shared/avatar/avatar";
import { Typography } from "@/components/ui";

export interface ConsultationExpertPreviewProps {
  name: string;
  title: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

function ConsultationExpertPreview({
  name,
  title,
  imageSrc,
  imageAlt,
  className,
}: ConsultationExpertPreviewProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-56 items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-sm",
        className,
      )}
    >
      <Avatar
        src={imageSrc}
        alt={imageAlt ?? name}
        fallback={name}
        className="size-12 rounded-lg"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <Typography
          variant="caption"
          color="muted"
          className="truncate uppercase tracking-wide"
          as="span"
        >
          Your expert
        </Typography>
        <Typography
          variant="bodySmallBold"
          color="default"
          className="truncate text-foreground"
          as="span"
        >
          {name}
        </Typography>
        <Typography
          variant="caption"
          color="muted"
          className="line-clamp-2 text-muted-foreground"
          as="span"
        >
          {title}
        </Typography>
      </div>
    </div>
  );
}

ConsultationExpertPreview.displayName = "ConsultationExpertPreview";

export { ConsultationExpertPreview };

"use client";

import * as React from "react";

import { Lock } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

export interface ConsultationBookingSecureNoteProps {
  className?: string;
}

function ConsultationBookingSecureNote({
  className,
}: ConsultationBookingSecureNoteProps) {
  return (
    <div className={cn("flex items-center gap-2 text-muted-foreground", className)}>
      <Icon
        icon={Lock}
        size="sm"
        color="inherit"
        className="text-primary"
        aria-hidden
      />
      <Typography
        variant="caption"
        color="muted"
        className="font-semibold uppercase tracking-wide"
        as="span"
      >
        Secure booking & data privacy
      </Typography>
    </div>
  );
}

ConsultationBookingSecureNote.displayName = "ConsultationBookingSecureNote";

export { ConsultationBookingSecureNote };

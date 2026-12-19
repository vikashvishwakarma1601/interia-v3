"use client";

import * as React from "react";

import { Bell, User, X } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { BrandLogo } from "@/components/shared/brand-logo/BrandLogo";
import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

type BudgetEstimatorAppHeaderMode = "questions" | "results";

interface BudgetEstimatorAppHeaderProps {
  mode: BudgetEstimatorAppHeaderMode;
  draftLabel?: string;
  onClose?: () => void;
  className?: string;
}

function BudgetEstimatorAppHeader({
  mode,
  draftLabel,
  onClose,
  className,
}: BudgetEstimatorAppHeaderProps) {
  return (
    <header
      className={cn(
        "flex w-full items-center justify-between border-b border-primary/10 bg-card px-6 py-4 lg:px-20",
        mode === "results" && "bg-card",
        "sticky top-0 left-0 right-0 z-50 bg-card backdrop-blur-sm shadow-sm",
        className,
      )}
    >
      <div className="w-full max-w-4xl mx-auto flex items-center justify-between ">
        <BrandLogo className="h-12 w-auto" />

        {mode === "questions" ? (
          <div className="flex items-center gap-4">
            {draftLabel ? (
              <Typography variant="bodySmallMedium" color="muted" as="span">
                {draftLabel}
              </Typography>
            ) : null}
            <Button
              variant="plain"
              type="button"
              onClick={onClose}
              className="flex size-10 cursor-pointer items-center justify-center rounded-lg bg-primary/10 transition-colors hover:bg-primary/20"
              aria-label="Close"
            >
              <Icon icon={X} size="sm" color="primary" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Button
              variant="plain"
              type="button"
              className="flex size-10 items-center justify-center rounded-lg bg-primary/10 transition-colors hover:bg-primary/20"
              aria-label="Notifications"
            >
              <Icon icon={Bell} size="sm" color="primary" />
            </Button>
            <Button
              variant="plain"
              type="button"
              className="flex size-10 items-center justify-center rounded-lg bg-primary/10 transition-colors hover:bg-primary/20"
              aria-label="Account"
            >
              <Icon icon={User} size="sm" color="primary" />
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}

BudgetEstimatorAppHeader.displayName = "BudgetEstimatorAppHeader";

export { BudgetEstimatorAppHeader };
export type { BudgetEstimatorAppHeaderProps };

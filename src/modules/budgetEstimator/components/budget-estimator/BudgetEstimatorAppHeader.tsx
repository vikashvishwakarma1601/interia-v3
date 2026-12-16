"use client";

import * as React from "react";

import { Bell, HouseLine, User, X } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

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
        "flex w-full items-center justify-between border-b border-primary/10 bg-white px-6 py-4 lg:px-20",
        mode === "results" && "bg-white",
        "sticky top-0 left-0 right-0 z-50 bg-white backdrop-blur-sm shadow-sm",
        className,
      )}
    >
      <div className="w-full max-w-4xl mx-auto flex items-center justify-between ">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex size-8 items-center justify-center rounded-lg",
              mode === "results" ? "bg-primary" : "bg-primary/10",
            )}
          >
            <Icon
              icon={HouseLine}
              size="sm"
              color="inherit"
              className={mode === "results" ? "text-white" : "text-primary"}
            />
          </div>
          <Typography
            variant="headline3"
            color="default"
            className="font-extrabold tracking-tight text-slate-900"
            as="span"
          >
            Interia
          </Typography>
        </div>

        {mode === "questions" ? (
          <div className="flex items-center gap-4">
            {draftLabel ? (
              <Typography variant="bodySmallMedium" color="muted" as="span">
                {draftLabel}
              </Typography>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="flex size-10 cursor-pointer items-center justify-center rounded-lg bg-primary/10 transition-colors hover:bg-primary/20"
              aria-label="Close"
            >
              <Icon icon={X} size="sm" color="primary" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-lg bg-primary/10 transition-colors hover:bg-primary/20"
              aria-label="Notifications"
            >
              <Icon icon={Bell} size="sm" color="primary" />
            </button>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-lg bg-primary/10 transition-colors hover:bg-primary/20"
              aria-label="Account"
            >
              <Icon icon={User} size="sm" color="primary" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

BudgetEstimatorAppHeader.displayName = "BudgetEstimatorAppHeader";

export { BudgetEstimatorAppHeader };
export type { BudgetEstimatorAppHeaderProps };

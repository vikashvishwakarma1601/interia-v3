"use client";

import * as React from "react";

import { ArrowLeft } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui";

export interface PostRequirementFooterActionsProps {
  showBack?: boolean;
  onBack?: () => void;
  onDraft?: () => void;
  primaryLabel: string;
  onPrimary: () => void;
  primaryDisabled?: boolean;
  className?: string;
}

function PostRequirementFooterActions({
  showBack = false,
  onBack,
  onDraft,
  primaryLabel,
  onPrimary,
  primaryDisabled = false,
  className,
}: PostRequirementFooterActionsProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 border-t border-border pt-12 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="min-h-[17px] sm:w-[70px]">
        {showBack ? (
          <Button
            variant="plain"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[11px] font-normal uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:text-muted-foreground"
          >
            <Icon
              icon={ArrowLeft}
              size="sm"
              className="text-muted-foreground"
              aria-hidden
            />
            Back
          </Button>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-end gap-4">
        {onDraft ? (
          <Button
            type="button"
            variant="outline"
            size="md"
            className="min-w-36 px-8"
            onClick={onDraft}
          >
            Draft Progress
          </Button>
        ) : null}
        <Button
          type="button"
          variant="primary"
          size="md"
          className="min-w-56 shadow-xl shadow-primary/20"
          disabled={primaryDisabled}
          onClick={onPrimary}
        >
          {primaryLabel}
        </Button>
      </div>
    </div>
  );
}

PostRequirementFooterActions.displayName = "PostRequirementFooterActions";

export { PostRequirementFooterActions };

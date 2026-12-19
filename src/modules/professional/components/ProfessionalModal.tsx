"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import { Button } from "@/components/ui";

interface ProfessionalModalProps {
  open: boolean;
  title: string;
  titleId: string;
  eyebrow?: string;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}

function ProfessionalModal({
  open,
  title,
  titleId,
  eyebrow,
  onClose,
  children,
  className,
}: ProfessionalModalProps) {
  React.useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4"
      onClick={onClose}
    >
      <div
        className={cn(
          "flex w-full max-w-lg flex-col gap-5 rounded-2xl border border-outline-variant bg-card p-6 shadow-lg md:p-7",
          className,
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            {eyebrow ? (
              <span className="font-sans text-xs leading-[14px] font-medium tracking-wider text-muted-foreground uppercase">
                {eyebrow}
              </span>
            ) : null}
            <h2
              id={titleId}
              className="font-sans text-[22px] leading-7 font-semibold tracking-[-0.2px] text-foreground"
            >
              {title}
            </h2>
          </div>
          <Button
            variant="plain"
            type="button"
            aria-label={`Close ${title}`}
            onClick={onClose}
            className="flex size-9 items-center justify-center rounded-full bg-surface-container text-foreground hover:bg-surface-container-high"
          >
            <StudioMaterialIcon name="close" className="text-[18px]" />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}

ProfessionalModal.displayName = "ProfessionalModal";

export { ProfessionalModal };

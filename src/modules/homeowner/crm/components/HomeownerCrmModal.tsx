"use client";

import * as React from "react";

import { X } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui";

interface HomeownerCrmModalProps {
  open: boolean;
  title: string;
  titleId: string;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

function HomeownerCrmModal({
  open,
  title,
  titleId,
  onClose,
  children,
  className,
  icon,
}: HomeownerCrmModalProps) {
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
          "flex w-full max-w-lg flex-col gap-5 rounded-[28px] border border-border bg-card p-6 shadow-lg md:p-8",
          className,
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {icon}
            <h2
              id={titleId}
              className="font-display text-[26px] leading-8 text-foreground"
            >
              {title}
            </h2>
          </div>
          <Button
            variant="plain"
            type="button"
            aria-label={`Close ${title}`}
            onClick={onClose}
            className="inline-flex size-9 items-center justify-center rounded-full bg-muted text-foreground hover:bg-accent"
          >
            <Icon icon={X} size="sm" className="text-foreground" />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}

HomeownerCrmModal.displayName = "HomeownerCrmModal";

export { HomeownerCrmModal };

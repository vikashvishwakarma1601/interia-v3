"use client";

import * as React from "react";

import { X } from "@/icons/phosphor";

import { cn } from "@/lib/utils";
import { DesignerListingFilterPanel } from "@/modules/designer/designerListing/components/DesignerListingFilterPanel";
import type { DesignerListingFilters } from "@/modules/designer/designerListing/types/DesignerListingFilters";

import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

interface DesignerListingFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: DesignerListingFilters;
  onFiltersChange: (filters: Partial<DesignerListingFilters>) => void;
  onResetFilters: () => void;
}

function DesignerListingFilterDrawer({
  open,
  onClose,
  filters,
  onFiltersChange,
  onResetFilters,
}: DesignerListingFilterDrawerProps) {
  React.useEffect(() => {
    if (!open) return;

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [open, onClose]);

  return (
    <>
      <Button
        variant="plain"
        type="button"
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-40 bg-primary/35 transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        tabIndex={open ? 0 : -1}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Designer filters"
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-background p-4 shadow-2xl transition-transform duration-300 ease-out lg:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="mb-3 flex items-center justify-between">
          <Typography
            variant="headline4"
            color="default"
            className="text-foreground"
            as="h2"
          >
            Filter Designers
          </Typography>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground hover:bg-background"
            onClick={onClose}
            aria-label="Close filters"
          >
            <Icon icon={X} size="sm" className="text-muted-foreground" />
          </Button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto pb-3">
          <DesignerListingFilterPanel
            filters={filters}
            onFiltersChange={onFiltersChange}
            onResetFilters={onResetFilters}
            className="border-none bg-transparent p-0 shadow-none"
          />
        </div>

        <Button
          type="button"
          className="h-11 rounded-xl text-sm"
          onClick={onClose}
        >
          View Results
        </Button>
      </aside>
    </>
  );
}

DesignerListingFilterDrawer.displayName = "DesignerListingFilterDrawer";

export { DesignerListingFilterDrawer };

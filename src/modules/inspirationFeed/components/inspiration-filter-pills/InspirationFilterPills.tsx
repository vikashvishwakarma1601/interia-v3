"use client";

import * as React from "react";

import { CaretDown } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui";

export type InspirationFilterId =
  | "all"
  | "living-room"
  | "kitchen"
  | "bedroom"
  | "modern-minimalist"
  | "japandi"
  | "industrial";

export interface InspirationFilterPill {
  id: InspirationFilterId;
  label: string;
  /** Show chevron (room-style dropdown affordance in Figma). */
  hasChevron?: boolean;
}

interface InspirationFilterPillsProps {
  pills: InspirationFilterPill[];
  activeId: InspirationFilterId;
  onChange: (id: InspirationFilterId) => void;
  className?: string;
}

function InspirationFilterPills({
  pills,
  activeId,
  onChange,
  className,
}: InspirationFilterPillsProps) {
  return (
    <div
      className={cn(
        "flex w-full items-center gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
      role="tablist"
      aria-label="Inspiration filters"
    >
      {pills.map((pill) => {
        const isActive = activeId === pill.id;
        return (
          <Button
            variant="plain"
            key={pill.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(pill.id)}
            className={cn(
              "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full px-6 py-0 text-sm font-semibold transition-colors",
              isActive
                ? "relative bg-primary text-white shadow-lg"
                : "border border-border bg-card text-foreground hover:border-border shadow-sm",
            )}
          >
            <span className="whitespace-nowrap">{pill.label}</span>
            {pill.hasChevron ? (
              <Icon
                icon={CaretDown}
                size="sm"
                color="inherit"
                className={cn(isActive ? "text-white" : "text-foreground")}
                aria-hidden
              />
            ) : null}
          </Button>
        );
      })}
    </div>
  );
}

InspirationFilterPills.displayName = "InspirationFilterPills";

export { InspirationFilterPills };

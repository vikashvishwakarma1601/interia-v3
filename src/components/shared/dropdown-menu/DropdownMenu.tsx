"use client";

import * as React from "react";

import { Check, CaretRight } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

interface DropdownMenuItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface DropdownMenuGroup {
  label: string;
  items: DropdownMenuItem[];
}

interface DropdownMenuProps {
  groups: DropdownMenuGroup[];
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

function DropdownMenu({
  groups,
  value,
  onValueChange,
  className,
}: DropdownMenuProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)} role="listbox">
      {groups.map((group, groupIndex) => (
        <React.Fragment key={group.label}>
          {groupIndex > 0 && (
            <div className="my-1 h-px bg-[#f1f5f9]" role="separator" />
          )}

          <div className="px-2 py-1">
            <span className="text-[10px] font-bold uppercase tracking-[1px] text-primary">
              {group.label}
            </span>
          </div>

          {group.items.map((item) => {
            const isSelected = value === item.value;
            return (
              <button
                key={item.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={item.disabled}
                onClick={() => onValueChange?.(item.value)}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg px-3 py-2.5",
                  "text-sm font-medium text-[#221510] select-none",
                  "cursor-pointer outline-none transition-colors duration-100",
                  "hover:bg-[rgba(238,95,47,0.05)]",
                  isSelected &&
                    "border border-[rgba(238,95,47,0.1)] bg-[rgba(238,95,47,0.05)] font-bold text-primary",
                  "disabled:pointer-events-none disabled:opacity-50",
                )}
              >
                {item.label}
                <span className="shrink-0">
                  {item.icon ? (
                    <span className="text-[#59413a]/40 [&_svg]:size-4">
                      {item.icon}
                    </span>
                  ) : isSelected ? (
                    <Check className="size-3 text-primary" weight="bold" />
                  ) : (
                    <CaretRight className="size-2.5 text-[#59413a]/30" />
                  )}
                </span>
              </button>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
}

DropdownMenu.displayName = "DropdownMenu";

export { DropdownMenu };
export type { DropdownMenuProps, DropdownMenuGroup, DropdownMenuItem };

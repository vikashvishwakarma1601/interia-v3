"use client";

import * as React from "react";

import { Tabs as RadixTabs } from "radix-ui";

import { cn } from "@/lib/utils";

const TAB_ITEMS = [
  { value: "about", label: "About" },
  { value: "portfolio", label: "Portfolio" },
  { value: "reviews", label: "Reviews" },
  // { value: 'pricing', label: 'Pricing' },
] as const;

interface DesignerProfileTabStripProps {
  className?: string;
}

function DesignerProfileTabStrip({ className }: DesignerProfileTabStripProps) {
  return (
    <RadixTabs.List
      className={cn(
        "flex gap-6 overflow-x-auto border-b border-primary/10 pb-px scrollbar-none sm:gap-10",
        className,
      )}
    >
      {TAB_ITEMS.map((item) => (
        <RadixTabs.Trigger
          key={item.value}
          value={item.value}
          className={cn(
            "relative shrink-0 cursor-pointer border-b-4 border-transparent pb-5",
            "text-sm font-bold uppercase tracking-wide",
            "text-muted-foreground outline-none transition-colors",
            "hover:text-foreground",
            "focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2",
            "data-[state=active]:border-primary data-[state=active]:text-foreground",
          )}
        >
          {item.label}
        </RadixTabs.Trigger>
      ))}
    </RadixTabs.List>
  );
}

DesignerProfileTabStrip.displayName = "DesignerProfileTabStrip";

export { DesignerProfileTabStrip, TAB_ITEMS };
export type { DesignerProfileTabStripProps };

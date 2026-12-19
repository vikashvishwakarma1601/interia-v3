"use client";

import * as React from "react";

import { Tabs as RadixTabs } from "radix-ui";

import { cn } from "@/lib/utils";
import { DESIGNER_PROFILE_TAB_ITEMS } from "@/modules/designer/designerProfile/constants";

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
      {DESIGNER_PROFILE_TAB_ITEMS.map((item) => (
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

export { DesignerProfileTabStrip };
export type { DesignerProfileTabStripProps };

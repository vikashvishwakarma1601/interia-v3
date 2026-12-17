"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Select, type SelectProps } from "@/components/ui";

const listingTriggerClassName = cn(
  "h-9 rounded-xl border border-primary/20 bg-card text-base font-normal text-foreground shadow-none",
  "px-4 hover:border-primary/30 hover:bg-card hover:shadow-none",
  "focus:border-2 focus:border-primary focus:bg-card",
  "data-[state=open]:border-2 data-[state=open]:border-primary data-[state=open]:bg-card",
  "[&_svg]:size-6 [&_svg]:text-foreground",
);

type DesignerListingSelectProps = Omit<
  SelectProps,
  "triggerClassName" | "label" | "hint"
> & {
  triggerClassName?: string;
};

function DesignerListingSelect({
  triggerClassName,
  ...props
}: DesignerListingSelectProps) {
  return (
    <Select
      {...props}
      className="bg-card h-9 rounded-lg text-base font-normal shadow-sm px-4"
      triggerClassName={cn(listingTriggerClassName, triggerClassName)}
    />
  );
}

DesignerListingSelect.displayName = "DesignerListingSelect";

export { DesignerListingSelect };

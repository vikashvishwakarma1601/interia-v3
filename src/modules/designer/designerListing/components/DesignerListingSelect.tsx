"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Select, type SelectProps } from "@/components/ui";

const listingTriggerClassName = cn(
  "h-9 rounded-xl border border-primary/20 bg-white text-base font-normal text-slate-900 shadow-none",
  "px-4 hover:border-primary/30 hover:bg-white hover:shadow-none",
  "focus:border-2 focus:border-primary focus:bg-white",
  "data-[state=open]:border-2 data-[state=open]:border-primary data-[state=open]:bg-white",
  "[&_svg]:size-6 [&_svg]:text-slate-900",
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
      className="bg-white h-9 rounded-lg text-base font-normal shadow-sm px-4"
      triggerClassName={cn(listingTriggerClassName, triggerClassName)}
    />
  );
}

DesignerListingSelect.displayName = "DesignerListingSelect";

export { DesignerListingSelect };

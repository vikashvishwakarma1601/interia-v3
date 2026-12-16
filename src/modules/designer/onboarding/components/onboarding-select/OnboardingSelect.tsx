"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Select, type SelectProps } from "@/components/ui";

const onboardingTriggerClassName = cn(
  "h-14 rounded-xl border border-primary/20 bg-white text-base font-normal text-slate-900 shadow-none",
  "px-4 hover:border-primary/30 hover:bg-white hover:shadow-none",
  "focus:border-2 focus:border-primary focus:bg-white",
  "data-[state=open]:border-2 data-[state=open]:border-primary data-[state=open]:bg-white",
  "[&_svg]:size-6 [&_svg]:text-slate-900",
);

function OnboardingSelect({
  triggerClassName,
  fullWidth = true,
  id,
  ...props
}: SelectProps) {
  return (
    <Select
      id={id}
      fullWidth={fullWidth}
      triggerClassName={cn(onboardingTriggerClassName, triggerClassName)}
      {...props}
    />
  );
}

OnboardingSelect.displayName = "OnboardingSelect";

export { OnboardingSelect };
export type { SelectProps } from "@/components/ui";

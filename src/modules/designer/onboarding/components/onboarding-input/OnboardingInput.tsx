"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Input, type InputProps } from "@/components/ui";

const onboardingInputClassName = cn(
  "h-14 rounded-xl border border-primary/20 bg-card text-foreground shadow-none",
  "placeholder:text-muted-foreground",
  "hover:border-primary/30 hover:bg-card hover:shadow-none",
  "focus:border-2 focus:border-primary focus:bg-card focus:shadow-none",
);

function OnboardingInput({ className, inputSize, ...props }: InputProps) {
  return (
    <Input
      inputSize={inputSize ?? "lg"}
      className={cn(onboardingInputClassName, className)}
      {...props}
    />
  );
}

OnboardingInput.displayName = "OnboardingInput";

export { OnboardingInput };
export type { InputProps as OnboardingInputProps } from "@/components/ui";

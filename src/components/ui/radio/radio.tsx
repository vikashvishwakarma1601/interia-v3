"use client";

import * as React from "react";

import { RadioGroup as RadixRadioGroup } from "radix-ui";

import { cn } from "@/lib/utils";

interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  disabled?: boolean;
  name?: string;
  required?: boolean;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

function RadioGroup({
  options,
  value,
  defaultValue,
  onValueChange,
  label,
  disabled,
  name,
  required,
  orientation = "vertical",
  className,
}: RadioGroupProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {label && (
        <span className="px-1 text-[10px] font-bold uppercase tracking-[1px] text-muted-foreground">
          {label}
        </span>
      )}

      <RadixRadioGroup.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        name={name}
        required={required}
        orientation={orientation}
        className={cn(
          "flex gap-3",
          orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
        )}
      >
        {options.map((option) => (
          <div key={option.value} className="flex items-center gap-3">
            <RadixRadioGroup.Item
              value={option.value}
              disabled={option.disabled}
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full",
                "border-2 border-foreground/30",
                "transition-all duration-200 ease-in-out",
                "outline-none cursor-pointer",
                "hover:border-primary/50",
                "focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2",
                "data-[state=checked]:border-primary",
                "disabled:pointer-events-none disabled:opacity-40",
              )}
            >
              <RadixRadioGroup.Indicator className="flex items-center justify-center">
                <span className="block size-2.5 rounded-full bg-primary" />
              </RadixRadioGroup.Indicator>
            </RadixRadioGroup.Item>

            <label
              className={cn(
                "text-sm font-medium text-foreground cursor-pointer select-none",
                option.disabled && "opacity-40 pointer-events-none",
              )}
            >
              {option.label}
            </label>
          </div>
        ))}
      </RadixRadioGroup.Root>
    </div>
  );
}

RadioGroup.displayName = "RadioGroup";

export { RadioGroup };
export type { RadioGroupProps, RadioOption };

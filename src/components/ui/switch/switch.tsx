"use client";

import * as React from "react";

import { Switch as RadixSwitch } from "radix-ui";

import { cn } from "@/lib/utils";

interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  name?: string;
  value?: string;
  required?: boolean;
  className?: string;
  id?: string;
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked,
      defaultChecked,
      onCheckedChange,
      label,
      disabled,
      name,
      value,
      required,
      className,
      id,
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const switchId = id || generatedId;

    return (
      <div className={cn("flex items-center justify-between gap-3", className)}>
        {label && (
          <label
            htmlFor={switchId}
            className={cn(
              "text-sm font-medium text-foreground cursor-pointer select-none",
              disabled && "opacity-40 pointer-events-none",
            )}
          >
            {label}
          </label>
        )}

        <RadixSwitch.Root
          ref={ref}
          id={switchId}
          checked={checked}
          defaultChecked={defaultChecked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
          name={name}
          value={value}
          required={required}
          className={cn(
            "relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center rounded-full",
            "bg-muted-foreground/20",
            "transition-colors duration-200 ease-in-out",
            "outline-none",
            "focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2",
            "data-[state=checked]:bg-primary",
            "disabled:pointer-events-none disabled:opacity-40",
          )}
        >
          <RadixSwitch.Thumb
            className={cn(
              "pointer-events-none block size-4 rounded-full bg-card",
              "shadow-sm",
              "transition-transform duration-200 ease-in-out",
              "translate-x-1 data-[state=checked]:translate-x-7",
            )}
          />
        </RadixSwitch.Root>
      </div>
    );
  },
);

Switch.displayName = "Switch";

export { Switch };
export type { SwitchProps };

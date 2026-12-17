"use client";

import * as React from "react";

import { Checkbox as RadixCheckbox } from "radix-ui";

import { cn } from "@/lib/utils";

interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  children?: React.ReactNode;
  disabled?: boolean;
  name?: string;
  value?: string;
  required?: boolean;
  className?: string;
  /** Merged into the Radix checkbox root for design-specific surfaces (e.g. listing filters). */
  rootClassName?: string;
  id?: string;
}

const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  (
    {
      checked,
      defaultChecked,
      onCheckedChange,
      label,
      children,
      disabled,
      name,
      value,
      required,
      className,
      rootClassName,
      id,
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const checkboxId = id || generatedId;

    return (
      <div className={cn("flex items-center gap-3", className)}>
        <RadixCheckbox.Root
          ref={ref}
          id={checkboxId}
          checked={checked}
          defaultChecked={defaultChecked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
          name={name}
          value={value}
          required={required}
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded",
            "border-2 border-transparent bg-muted",
            "transition-all duration-200 ease-in-out",
            "outline-none cursor-pointer",
            "hover:bg-accent",
            "focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2",
            "data-[state=checked]:bg-primary data-[state=checked]:border-primary",
            "disabled:pointer-events-none disabled:opacity-40",
            rootClassName,
          )}
        >
          <RadixCheckbox.Indicator className="text-primary-foreground">
            <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
              <path
                d="M1 3.5L4 6.5L10 0.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </RadixCheckbox.Indicator>
        </RadixCheckbox.Root>

        {(label || children) && (
          <label
            htmlFor={checkboxId}
            className={cn(
              "text-sm font-medium text-foreground cursor-pointer select-none",
              disabled && "opacity-40 pointer-events-none",
            )}
          >
            {children ?? label}
          </label>
        )}
      </div>
    );
  },
);

Checkbox.displayName = "Checkbox";

export { Checkbox };
export type { CheckboxProps };

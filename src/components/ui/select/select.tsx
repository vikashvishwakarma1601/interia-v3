"use client";

import * as React from "react";

import { CaretDown, CaretUp, Check, Lock } from "@/icons/phosphor";
import { Select as RadixSelect } from "radix-ui";

import { cn } from "@/lib/utils";

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  hint?: string;
  error?: string;
  isInvalid?: boolean;
  disabled?: boolean;
  leadingIcon?: React.ReactNode;
  fullWidth?: boolean;
  name?: string;
  required?: boolean;
  className?: string;
  /** Merged into the trigger for layout-specific styling (e.g. onboarding). */
  triggerClassName?: string;
  /** Merged into the label so a layout can match sibling fields. */
  labelClassName?: string;
  /** When set, used for the trigger id (e.g. external label association). */
  id?: string;
  "aria-label"?: string;
}

function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select an option…",
  label,
  hint,
  error,
  isInvalid,
  disabled,
  leadingIcon,
  fullWidth,
  name,
  required,
  className,
  triggerClassName,
  labelClassName,
  id: idProp,
  "aria-label": ariaLabel,
}: SelectProps) {
  const generatedId = React.useId();
  const id = idProp ?? generatedId;
  const hasError = isInvalid || !!error;

  const describedBy = [
    error ? `${id}-error` : null,
    hint && !error ? `${id}-hint` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={cn("flex flex-col gap-2", fullWidth && "w-full", className)}
    >
      {label && (
        <label
          htmlFor={id}
          className={cn(
            "px-1 text-[10px] font-bold uppercase tracking-[1px] text-muted-foreground",
            labelClassName,
          )}
        >
          {label}
        </label>
      )}

      <RadixSelect.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        name={name}
        required={required}
      >
        <RadixSelect.Trigger
          id={id}
          aria-label={ariaLabel}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy || undefined}
          className={cn(
            "group relative inline-flex h-12 items-center justify-between gap-2",
            "rounded-lg border-2 border-transparent px-[14px]",
            "bg-input text-base font-normal text-foreground",
            "cursor-pointer outline-none transition-all duration-200",
            "hover:bg-muted hover:shadow-soft",
            "focus:border-primary focus:bg-card focus:shadow-none",
            "data-[state=open]:border-primary data-[state=open]:bg-card data-[state=open]:shadow-none",
            "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40",
            leadingIcon && "pl-12",
            fullWidth && "w-full",
            hasError && "border-red-500 focus:border-red-500",
            triggerClassName,
          )}
        >
          {leadingIcon && (
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground [&_svg]:size-5">
              {leadingIcon}
            </span>
          )}

          <RadixSelect.Value placeholder={placeholder} />

          <RadixSelect.Icon className="shrink-0">
            {disabled ? (
              <Lock className="size-4 text-foreground" weight="bold" />
            ) : (
              <CaretDown
                className="size-3 text-foreground transition-transform duration-200 group-data-[state=open]:rotate-180"
                weight="bold"
              />
            )}
          </RadixSelect.Icon>
        </RadixSelect.Trigger>

        <RadixSelect.Portal>
          <RadixSelect.Content
            position="popper"
            sideOffset={4}
            className={cn(
              "z-50 max-h-64 min-w-(--radix-select-trigger-width) overflow-hidden",
              "rounded-xl border border-border bg-card",
              "shadow-lift",
              "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
              "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
            )}
          >
            <RadixSelect.ScrollUpButton className="flex h-6 items-center justify-center">
              <CaretUp className="size-3 text-muted-foreground" />
            </RadixSelect.ScrollUpButton>

            <RadixSelect.Viewport className="p-1">
              {options.map((option) => (
                <RadixSelect.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className={cn(
                    "relative flex cursor-pointer items-center justify-between rounded-lg px-4 py-3",
                    "text-sm font-medium text-foreground select-none",
                    "outline-none transition-colors duration-100",
                    "data-highlighted:bg-primary/5",
                    "data-[state=checked]:bg-primary/5 data-[state=checked]:font-bold data-[state=checked]:text-primary",
                    "data-disabled:pointer-events-none data-disabled:opacity-50",
                  )}
                >
                  <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
                  <RadixSelect.ItemIndicator>
                    <Check className="size-3 text-primary" weight="bold" />
                  </RadixSelect.ItemIndicator>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>

            <RadixSelect.ScrollDownButton className="flex h-6 items-center justify-center">
              <CaretDown className="size-3 text-muted-foreground" />
            </RadixSelect.ScrollDownButton>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>

      {error && (
        <p
          id={`${id}-error`}
          className="px-1 text-xs text-red-500"
          role="alert"
        >
          {error}
        </p>
      )}

      {!error && hint && (
        <p id={`${id}-hint`} className="px-1 text-xs text-muted-foreground/60">
          {hint}
        </p>
      )}
    </div>
  );
}

Select.displayName = "Select";

export { Select };
export type { SelectProps, SelectOption };

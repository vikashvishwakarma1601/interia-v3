"use client";

import * as React from "react";

import { X } from "@/icons/phosphor";

import { cn } from "@/lib/utils";
import { Button, Input, Label } from "@/components/ui";

interface MultiSelectOption {
  value: string;
  label: string;
}

interface MultiSelectProps {
  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

function MultiSelect({
  options,
  value: controlledValue,
  defaultValue = [],
  onValueChange,
  placeholder = "Add tags…",
  label,
  disabled,
  fullWidth,
  className,
}: MultiSelectProps) {
  const id = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [internalValue, setInternalValue] =
    React.useState<string[]>(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  const selectedOptions = React.useMemo(
    () => options.filter((o) => value.includes(o.value)),
    [options, value],
  );

  const availableOptions = React.useMemo(() => {
    const unselected = options.filter((o) => !value.includes(o.value));
    if (!inputValue) return unselected;
    const lower = inputValue.toLowerCase();
    return unselected.filter((o) => o.label.toLowerCase().includes(lower));
  }, [options, value, inputValue]);

  const updateValue = (newValue: string[]) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
  };

  const handleRemove = (optionValue: string) => {
    if (disabled) return;
    updateValue(value.filter((v) => v !== optionValue));
  };

  const handleSelect = (optionValue: string) => {
    updateValue([...value, optionValue]);
    setInputValue("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !inputValue && value.length > 0) {
      handleRemove(value[value.length - 1]);
    }
    if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div
      className={cn("flex flex-col gap-2", fullWidth && "w-full", className)}
    >
      {label && (
        <Label
          htmlFor={id}
          className="px-1 text-[10px] font-bold uppercase tracking-[1px] text-muted-foreground"
        >
          {label}
        </Label>
      )}

      <div className="relative">
        <div
          className={cn(
            "flex min-h-14 flex-wrap items-center gap-2 rounded-lg",
            "border-2 border-transparent bg-input px-2.5 py-3",
            "transition-all duration-200",
            "focus-within:border-primary focus-within:bg-card",
            disabled && "pointer-events-none opacity-40",
          )}
          onClick={() => inputRef.current?.focus()}
        >
          {selectedOptions.map((option) => (
            <span
              key={option.value}
              className={cn(
                "inline-flex items-center gap-2 rounded-full",
                "border border-border bg-card px-3.5 py-[7px]",
                "text-xs font-bold text-foreground",
                "shadow-sm",
              )}
            >
              {option.label}
              <Button
                variant="plain"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(option.value);
                }}
                className="text-muted-foreground/60 transition-colors hover:text-foreground"
                aria-label={`Remove ${option.label}`}
              >
                <X className="size-2" weight="bold" />
              </Button>
            </span>
          ))}

          <Input
            appearance="plain"
            ref={inputRef}
            id={id}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => {
              setTimeout(() => setOpen(false), 150);
            }}
            onKeyDown={handleKeyDown}
            placeholder={value.length === 0 ? placeholder : "Add tags…"}
            disabled={disabled}
            className={cn(
              "min-w-[120px] flex-1 bg-transparent px-3 py-1.5",
              "text-sm text-foreground placeholder:text-muted-foreground",
              "outline-none",
            )}
          />
        </div>

        {open && availableOptions.length > 0 && (
          <div
            className={cn(
              "absolute left-0 right-0 top-full z-50 mt-1",
              "max-h-48 overflow-y-auto rounded-xl border border-border bg-card",
              "shadow-lift",
            )}
          >
            {availableOptions.map((option) => (
              <Button
                variant="plain"
                key={option.value}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleSelect(option.value)}
                className={cn(
                  "flex w-full items-center px-4 py-3",
                  "text-left text-sm text-foreground",
                  "outline-none transition-colors duration-100",
                  "hover:bg-primary/5",
                )}
              >
                {option.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

MultiSelect.displayName = "MultiSelect";

export { MultiSelect };
export type { MultiSelectProps, MultiSelectOption };

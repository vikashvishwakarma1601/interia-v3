"use client";

import * as React from "react";

import { X } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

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
        <label
          htmlFor={id}
          className="px-1 text-[10px] font-bold uppercase tracking-[1px] text-[#59413a]"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <div
          className={cn(
            "flex min-h-14 flex-wrap items-center gap-2 rounded-lg",
            "border-2 border-transparent bg-[#f1eeee] px-2.5 py-3",
            "transition-all duration-200",
            "focus-within:border-primary focus-within:bg-white",
            disabled && "pointer-events-none opacity-40",
          )}
          onClick={() => inputRef.current?.focus()}
        >
          {selectedOptions.map((option) => (
            <span
              key={option.value}
              className={cn(
                "inline-flex items-center gap-2 rounded-full",
                "border border-[#e2e8f0] bg-white px-3.5 py-[7px]",
                "text-xs font-bold text-[#221510]",
                "shadow-sm",
              )}
            >
              {option.label}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(option.value);
                }}
                className="text-[#59413a]/60 transition-colors hover:text-[#221510]"
                aria-label={`Remove ${option.label}`}
              >
                <X className="size-2" weight="bold" />
              </button>
            </span>
          ))}

          <input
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
              "text-sm text-[#221510] placeholder:text-[#6b7280]",
              "outline-none",
            )}
          />
        </div>

        {open && availableOptions.length > 0 && (
          <div
            className={cn(
              "absolute left-0 right-0 top-full z-50 mt-1",
              "max-h-48 overflow-y-auto rounded-xl border border-[#e2e8f0] bg-white",
              "shadow-[0px_10px_40px_-10px_rgba(238,95,47,0.15)]",
            )}
          >
            {availableOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleSelect(option.value)}
                className={cn(
                  "flex w-full items-center px-4 py-3",
                  "text-left text-sm text-[#221510]",
                  "outline-none transition-colors duration-100",
                  "hover:bg-[rgba(238,95,47,0.05)]",
                )}
              >
                {option.label}
              </button>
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

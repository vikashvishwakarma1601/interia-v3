"use client";

import * as React from "react";

import { MagnifyingGlass, Check } from "@phosphor-icons/react";
import { Popover } from "radix-ui";

import { cn } from "@/lib/utils";

interface SearchableSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SearchableSelectProps {
  options: SearchableSelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  label?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

function SearchableSelect({
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  placeholder = "Select an option…",
  searchPlaceholder = "Search…",
  label,
  disabled,
  fullWidth,
  className,
}: SearchableSelectProps) {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  const filtered = React.useMemo(() => {
    if (!search) return options;
    const lower = search.toLowerCase();
    return options.filter((o) => o.label.toLowerCase().includes(lower));
  }, [options, search]);

  const selectedLabel = React.useMemo(
    () => options.find((o) => o.value === value)?.label,
    [options, value],
  );

  const handleSelect = (optionValue: string) => {
    if (!isControlled) {
      setInternalValue(optionValue);
    }
    onValueChange?.(optionValue);
    setOpen(false);
    setSearch("");
  };

  React.useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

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

      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild disabled={disabled}>
          <button
            id={id}
            type="button"
            className={cn(
              "inline-flex h-12 items-center justify-between gap-2",
              "rounded-lg border border-[#e2e8f0] bg-white px-4",
              "text-base font-normal text-[#221510]",
              "shadow-sm outline-none transition-all duration-200",
              "hover:border-[#cbd5e1]",
              "focus:border-primary focus:ring-2 focus:ring-primary/20",
              "data-[state=open]:border-primary data-[state=open]:ring-2 data-[state=open]:ring-primary/20",
              "disabled:pointer-events-none disabled:opacity-40",
              fullWidth && "w-full",
            )}
          >
            <span className={cn(!selectedLabel && "text-[#6b7280]")}>
              {selectedLabel || placeholder}
            </span>
            <MagnifyingGlass className="size-[18px] shrink-0 text-[#59413a]" />
          </button>
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Content
            sideOffset={4}
            align="start"
            className={cn(
              "z-50 w-(--radix-popover-trigger-width) overflow-hidden",
              "rounded-xl border border-[#e2e8f0] bg-white",
              "shadow-[0px_10px_40px_-10px_rgba(238,95,47,0.15)]",
              "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
              "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
            )}
          >
            <div className="border-b border-[#f1f5f9] px-3 pb-3 pt-3">
              <input
                ref={inputRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                className={cn(
                  "h-9 w-full rounded-md bg-[#f8fafc] px-3",
                  "text-sm text-[#221510] placeholder:text-[#6b7280]",
                  "outline-none",
                )}
              />
            </div>

            <div className="max-h-48 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="px-4 py-3 text-sm text-[#59413a]/60">
                  No results found.
                </div>
              ) : (
                filtered.map((option) => {
                  const isSelected = value === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      disabled={option.disabled}
                      onClick={() => handleSelect(option.value)}
                      className={cn(
                        "flex w-full items-center justify-between px-4 py-3",
                        "text-left text-sm text-[#221510]",
                        "outline-none transition-colors duration-100",
                        "hover:bg-[rgba(238,95,47,0.05)]",
                        isSelected &&
                          "bg-[rgba(238,95,47,0.05)] font-bold text-primary",
                        "disabled:pointer-events-none disabled:opacity-50",
                      )}
                    >
                      {option.label}
                      {isSelected && (
                        <Check className="size-3 text-primary" weight="bold" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}

SearchableSelect.displayName = "SearchableSelect";

export { SearchableSelect };
export type { SearchableSelectProps, SearchableSelectOption };

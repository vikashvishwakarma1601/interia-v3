"use client";

import * as React from "react";

import { MagnifyingGlass, Check } from "@/icons/phosphor";
import { Popover } from "radix-ui";

import { cn } from "@/lib/utils";
import { Button, Input, Label } from "@/components/ui";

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
        <Label
          htmlFor={id}
          className="px-1 text-[10px] font-bold uppercase tracking-[1px] text-muted-foreground"
        >
          {label}
        </Label>
      )}

      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild disabled={disabled}>
          <Button
            variant="plain"
            id={id}
            type="button"
            className={cn(
              "inline-flex h-12 items-center justify-between gap-2",
              "rounded-lg border border-border bg-card px-4",
              "text-base font-normal text-foreground",
              "shadow-sm outline-none transition-all duration-200",
              "hover:border-foreground/30",
              "focus:border-primary focus:ring-2 focus:ring-primary/20",
              "data-[state=open]:border-primary data-[state=open]:ring-2 data-[state=open]:ring-primary/20",
              "disabled:pointer-events-none disabled:opacity-40",
              fullWidth && "w-full",
            )}
          >
            <span className={cn(!selectedLabel && "text-muted-foreground")}>
              {selectedLabel || placeholder}
            </span>
            <MagnifyingGlass className="size-[18px] shrink-0 text-muted-foreground" />
          </Button>
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Content
            sideOffset={4}
            align="start"
            className={cn(
              "z-50 w-(--radix-popover-trigger-width) overflow-hidden",
              "rounded-xl border border-border bg-card",
              "shadow-lift",
              "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
              "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
            )}
          >
            <div className="border-b border-border px-3 pb-3 pt-3">
              <Input
                appearance="plain"
                ref={inputRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                className={cn(
                  "h-9 w-full rounded-full bg-muted px-3",
                  "text-sm text-foreground placeholder:text-muted-foreground",
                  "outline-none",
                )}
              />
            </div>

            <div className="max-h-48 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="px-4 py-3 text-sm text-muted-foreground/60">
                  No results found.
                </div>
              ) : (
                filtered.map((option) => {
                  const isSelected = value === option.value;
                  return (
                    <Button
                      variant="plain"
                      key={option.value}
                      type="button"
                      disabled={option.disabled}
                      onClick={() => handleSelect(option.value)}
                      className={cn(
                        "flex w-full items-center justify-between px-4 py-3",
                        "text-left text-sm text-foreground",
                        "outline-none transition-colors duration-100",
                        "hover:bg-primary/5",
                        isSelected && "bg-primary/5 font-bold text-primary",
                        "disabled:pointer-events-none disabled:opacity-50",
                      )}
                    >
                      {option.label}
                      {isSelected && (
                        <Check className="size-3 text-primary" weight="bold" />
                      )}
                    </Button>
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

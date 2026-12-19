"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";

interface HomeownerCrmFilterPillsProps<T extends string> {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (value: T) => void;
}

function HomeownerCrmFilterPills<T extends string>({
  label,
  value,
  options,
  onChange,
}: HomeownerCrmFilterPillsProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-1.5"
    >
      {options.map((option) => {
        const active = option.id === value;
        return (
          <Button
            variant="plain"
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            data-filter-id={option.id}
            className={cn(
              "rounded-full px-3 py-1.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] uppercase transition-colors duration-150",
              active
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-foreground hover:bg-muted",
            )}
          >
            {option.label}
          </Button>
        );
      })}
    </div>
  );
}

export { HomeownerCrmFilterPills };

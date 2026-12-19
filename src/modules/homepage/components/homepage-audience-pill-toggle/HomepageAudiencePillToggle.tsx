"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";

export type HomepageAudience = "homeowner" | "professional";

interface HomepageAudiencePillToggleProps {
  value: HomepageAudience;
  onChange: (next: HomepageAudience) => void;
  className?: string;
}

function HomepageAudiencePillToggle({
  value,
  onChange,
  className,
}: HomepageAudiencePillToggleProps) {
  return (
    <div
      role="group"
      aria-label="Audience"
      className={cn(
        "inline-flex rounded-full border border-border bg-muted p-1",
        className,
      )}
    >
      {(
        [
          { id: "homeowner" as const, label: "Homeowner" },
          { id: "professional" as const, label: "Professional" },
        ] as const
      ).map((opt) => {
        const selected = value === opt.id;
        return (
          <Button
            variant="plain"
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={cn(
              "min-h-9 rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.04em] transition-colors duration-500 ease-decore",
              selected
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {opt.label}
          </Button>
        );
      })}
    </div>
  );
}

HomepageAudiencePillToggle.displayName = "HomepageAudiencePillToggle";

export { HomepageAudiencePillToggle };

"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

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
        "inline-flex rounded-full border border-atelier-border bg-atelier-surface p-1",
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
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
              selected
                ? "bg-atelier-accent text-white shadow-sm"
                : "text-atelier-body hover:text-atelier-ink",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

HomepageAudiencePillToggle.displayName = "HomepageAudiencePillToggle";

export { HomepageAudiencePillToggle };

"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { HOW_IT_WORKS_AUDIENCE_OPTIONS } from "@/modules/howItWorks/constants";

import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui";

type HowItWorksAudience = "homeowners" | "professionals";

interface HowItWorksAudienceToggleProps {
  value: HowItWorksAudience;
  onChange: (next: HowItWorksAudience) => void;
  className?: string;
}

function HowItWorksAudienceToggle({
  value,
  onChange,
  className,
}: HowItWorksAudienceToggleProps) {
  return (
    <div
      className={cn(
        "flex w-full justify-center border-b border-primary/10 bg-background",
        className,
      )}
      role="tablist"
      aria-label="Choose how Interia works for you"
    >
      <div className="flex h-18 w-full max-w-7xl items-stretch justify-center gap-10 px-6 sm:px-10 lg:px-20">
        {HOW_IT_WORKS_AUDIENCE_OPTIONS.map((opt) => {
          const selected = value === opt.id;
          return (
            <Button
              variant="plain"
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={selected}
              id={`how-it-works-tab-${opt.id}`}
              onClick={() => onChange(opt.id)}
              className={cn(
                "relative flex items-center justify-center gap-2 py-6 text-sm font-semibold uppercase tracking-wide transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2",
                selected
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon
                icon={opt.icon}
                size="md"
                color="inherit"
                className={selected ? "text-primary" : "text-muted-foreground"}
              />
              {opt.label}
              {selected ? (
                <span
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                  aria-hidden
                />
              ) : null}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

HowItWorksAudienceToggle.displayName = "HowItWorksAudienceToggle";

export { HowItWorksAudienceToggle };
export type { HowItWorksAudience, HowItWorksAudienceToggleProps };

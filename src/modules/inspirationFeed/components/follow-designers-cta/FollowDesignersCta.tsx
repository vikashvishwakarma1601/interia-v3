"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Button, Typography } from "@/components/ui";

interface FollowDesignersCtaProps {
  title: string;
  description: string;
  avatarUrls: readonly string[];
  actionLabel: string;
  onAction?: () => void;
  className?: string;
}

function FollowDesignersCta({
  title,
  description,
  avatarUrls,
  actionLabel,
  onAction,
}: FollowDesignersCtaProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-linear-to-r from-primary/10 via-primary/10 to-transparent p-1",
      )}
    >
      <div className="flex flex-col gap-6 rounded-xl border border-background/20 bg-card/95 p-6 shadow-sm backdrop-blur-sm md:flex-row md:items-center md:justify-between md:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start pr-0 sm:pr-3">
            {avatarUrls.slice(0, 3).map((url, i) => (
              <span
                key={`${url}-${i}`}
                className={cn(
                  "size-10 shrink-0 rounded-full border-2 border-background bg-cover bg-top shadow-sm",
                  i > 0 && "-ml-3",
                )}
                style={{ backgroundImage: `url(${url})` }}
                aria-hidden
              />
            ))}
          </div>
          <div className="min-w-0 max-w-md">
            <Typography
              variant="headline4"
              color="default"
              className="text-lg leading-7"
              as="p"
            >
              {title}
            </Typography>
            <Typography variant="bodySmall" color="muted" className="mt-1">
              {description}
            </Typography>
          </div>
        </div>
        <Button
          type="button"
          variant="primary"
          size="md"
          className="h-12 shrink-0 px-10 py-3 text-base"
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      </div>
    </div>
  );
}

FollowDesignersCta.displayName = "FollowDesignersCta";

export { FollowDesignersCta };
export type { FollowDesignersCtaProps };

"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Button, Typography } from "@/components/ui";

interface InspirationLoadMoreProps {
  label: string;
  summary: string;
  onLoadMore?: () => void;
  className?: string;
}

function InspirationLoadMore({
  label,
  summary,
  onLoadMore,
  className,
}: InspirationLoadMoreProps) {
  return (
    <div className={cn("flex flex-col items-center gap-4 pt-8", className)}>
      <Button
        type="button"
        variant="outline"
        size="lg"
        className="h-auto border-2 px-12 py-4 text-base shadow-[0px_20px_25px_-5px_rgba(238,95,47,0.05),0px_8px_10px_-6px_rgba(238,95,47,0.05)]"
        onClick={onLoadMore}
      >
        {label}
      </Button>
      <Typography
        variant="bodySmall"
        color="muted"
        className="text-slate-400"
        as="p"
      >
        {summary}
      </Typography>
    </div>
  );
}

InspirationLoadMore.displayName = "InspirationLoadMore";

export { InspirationLoadMore };
export type { InspirationLoadMoreProps };

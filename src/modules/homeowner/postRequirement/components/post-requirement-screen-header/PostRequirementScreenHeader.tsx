"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Typography } from "@/components/ui";

export interface PostRequirementScreenHeaderProps {
  /** e.g. "New Project Journey" */
  eyebrow: string;
  /** e.g. "Post a Requirement" */
  title: string;
  className?: string;
}

function PostRequirementScreenHeader({
  eyebrow,
  title,
  className,
}: PostRequirementScreenHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-4", className)}>
      <Typography
        variant="overline"
        color="primary"
        className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary"
        as="p"
      >
        {eyebrow}
      </Typography>
      <Typography
        as="h1"
        className="text-4xl font-semibold leading-none tracking-tight text-foreground md:text-5xl md:leading-none md:tracking-[-0.025em]"
      >
        {title}
      </Typography>
    </header>
  );
}

PostRequirementScreenHeader.displayName = "PostRequirementScreenHeader";

export { PostRequirementScreenHeader };

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface StudioCardProps {
  as?: "article" | "section" | "div";
  id?: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}

function StudioCard({
  as: Tag = "article",
  id,
  className,
  children,
  "aria-label": ariaLabel,
}: StudioCardProps) {
  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      className={cn(
        "rounded-2xl border border-outline-variant/60 bg-card",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

StudioCard.displayName = "StudioCard";

export { StudioCard };

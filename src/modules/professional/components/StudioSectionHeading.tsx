import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface StudioSectionHeadingProps {
  title: string;
  action?: ReactNode;
  truncate?: boolean;
}

function StudioSectionHeading({
  title,
  action,
  truncate = false,
}: StudioSectionHeadingProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2
        className={cn(
          "font-sans text-[17px] leading-[22px] font-semibold tracking-[-0.1px] text-foreground",
          truncate ? "min-w-0 truncate" : null,
        )}
      >
        {title}
      </h2>
      {action}
    </div>
  );
}

StudioSectionHeading.displayName = "StudioSectionHeading";

export { StudioSectionHeading };

import * as React from "react";

import { cn } from "@/lib/utils";

import { Typography } from "@/components/ui";

interface TrustItem {
  value: string;
  label: string;
}

interface HomepageTrustStripProps {
  items: readonly TrustItem[];
  className?: string;
}

function HomepageTrustStrip({ items, className }: HomepageTrustStripProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 border-t border-atelier-border pt-8 md:flex-row md:gap-0",
        className,
      )}
    >
      {items.map((item, i) => (
        <div
          key={item.label}
          className={cn(
            "flex min-w-0 flex-1 flex-col gap-1",
            i > 0 && "md:border-l md:border-atelier-border md:pl-8",
          )}
        >
          <Typography
            as="p"
            variant="headline3"
            className="font-semibold tracking-tight text-atelier-ink"
          >
            {item.value}
          </Typography>
          <Typography
            as="p"
            variant="caption"
            className="font-medium uppercase tracking-wide text-atelier-body"
          >
            {item.label}
          </Typography>
        </div>
      ))}
    </div>
  );
}

HomepageTrustStrip.displayName = "HomepageTrustStrip";

export { HomepageTrustStrip };
export type { HomepageTrustStripProps, TrustItem };

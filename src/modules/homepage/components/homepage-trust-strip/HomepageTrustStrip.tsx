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
        "grid gap-8 border-t border-border pt-8 sm:grid-cols-3 sm:gap-0",
        className,
      )}
    >
      {items.map((item, i) => (
        <div
          key={item.label}
          className={cn(
            "flex min-w-0 flex-col gap-2",
            i > 0 && "sm:border-l sm:border-border sm:pl-8",
          )}
        >
          <Typography as="p" variant="headline2" className="text-foreground">
            {item.value}
          </Typography>
          <Typography
            as="p"
            variant="overline"
            className="text-muted-foreground"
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

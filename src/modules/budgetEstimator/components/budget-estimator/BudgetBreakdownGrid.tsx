import { Armchair, Hammer, PaintBrush } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

type BreakdownKey = "materials" | "furniture" | "labor";

const ICONS: Record<BreakdownKey, typeof PaintBrush> = {
  materials: PaintBrush,
  furniture: Armchair,
  labor: Hammer,
};

const ICON_BG: Record<BreakdownKey, string> = {
  materials: "bg-orange-100",
  furniture: "bg-blue-100",
  labor: "bg-green-100",
};

interface BreakdownItem {
  key: BreakdownKey;
  label: string;
  amountLabel: string;
  description: string;
}

interface BudgetBreakdownGridProps {
  items: BreakdownItem[];
  className?: string;
}

function BudgetBreakdownGrid({ items, className }: BudgetBreakdownGridProps) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-3", className)}>
      {items.map((item) => (
        <article
          key={item.key}
          className="rounded-xl border border-primary/10 bg-white p-6 shadow-sm"
        >
          <div
            className={cn(
              "mb-4 flex size-12 items-center justify-center rounded-lg",
              ICON_BG[item.key],
            )}
          >
            <Icon
              icon={ICONS[item.key]}
              size="md"
              color="default"
              className="text-slate-900"
            />
          </div>
          <Typography
            variant="headline4"
            color="default"
            className="mb-1 text-slate-900"
            as="h4"
          >
            {item.label}
          </Typography>
          <Typography
            variant="headline3"
            color="primary"
            className="mb-2 text-2xl"
            as="p"
          >
            {item.amountLabel}
          </Typography>
          <Typography
            variant="bodySmall"
            color="muted"
            className="text-slate-500"
            as="p"
          >
            {item.description}
          </Typography>
        </article>
      ))}
    </div>
  );
}

BudgetBreakdownGrid.displayName = "BudgetBreakdownGrid";

export { BudgetBreakdownGrid };

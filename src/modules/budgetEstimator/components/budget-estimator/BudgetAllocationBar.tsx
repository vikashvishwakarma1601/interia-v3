import { ChartPie } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

export interface BudgetAllocationSliceProps {
  key: "materials" | "furniture" | "labor";
  label: string;
  percent: number;
  colorClass: string;
}

interface BudgetAllocationBarProps {
  slices: BudgetAllocationSliceProps[];
  title?: string;
  className?: string;
}

function BudgetAllocationBar({
  slices,
  title = "Budget Allocation",
  className,
}: BudgetAllocationBarProps) {
  return (
    <section
      className={cn(
        "flex flex-col gap-6 rounded-xl border border-primary/10 bg-card px-8 pb-8 pt-12 shadow-sm",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <Icon
          icon={ChartPie}
          size="md"
          color="default"
          className="text-foreground"
        />
        <Typography
          variant="headline4"
          color="default"
          className=" text-foreground"
          as="h3"
        >
          {title}
        </Typography>
      </div>
      <div className="flex h-8 w-full overflow-hidden rounded-full">
        {slices.map((slice) => (
          <div
            key={slice.key}
            className={cn(
              slice.colorClass,
              "first:rounded-l-full last:rounded-r-full",
            )}
            style={{ flexGrow: slice.percent, flexBasis: 0 }}
          />
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {slices.map((slice) => (
          <div key={slice.key} className="flex items-center gap-2">
            <span
              className={cn("size-3 shrink-0 rounded-full", slice.colorClass)}
              aria-hidden
            />
            <Typography
              variant="bodySmallMedium"
              color="default"
              className="text-foreground"
              as="span"
            >
              {slice.label}
            </Typography>
          </div>
        ))}
      </div>
    </section>
  );
}

BudgetAllocationBar.displayName = "BudgetAllocationBar";

export { BudgetAllocationBar };

import { cn } from "@/lib/utils";

interface StudioChartBarProps {
  day: string;
  heightClass: string;
  emphasized?: boolean;
  outlined?: boolean;
  tooltipAmount?: string;
  tooltipDetail?: string;
  barMaxWidthClass?: string;
}

function StudioChartBar({
  day,
  heightClass,
  emphasized = false,
  outlined = false,
  tooltipAmount,
  tooltipDetail,
  barMaxWidthClass = "max-w-[44px]",
}: StudioChartBarProps) {
  return (
    <div className="relative flex h-full flex-col items-center justify-end gap-2">
      {emphasized && tooltipAmount && tooltipDetail ? (
        <div className="absolute -top-9 left-1/2 z-10 hidden -translate-x-1/2 flex-col gap-0.5 rounded-xl border border-outline-variant bg-surface-container px-3 py-1.5 whitespace-nowrap shadow-sm tabular-nums sm:flex">
          <div className="flex items-center gap-1.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            <span className="size-2 rounded-full bg-sage" />
            <span>{tooltipAmount}</span>
          </div>
          <span className="font-sans text-xs leading-4 text-muted-foreground">
            {tooltipDetail}
          </span>
        </div>
      ) : null}
      <div
        className={cn(
          "w-full rounded-lg",
          barMaxWidthClass,
          heightClass,
          emphasized ? "bar-hatched" : "bg-sage-tint/50",
          outlined ? "border-2 border-tertiary" : null,
        )}
      />
      <span
        className={cn(
          "font-sans text-xs leading-4",
          emphasized ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {day}
      </span>
    </div>
  );
}

StudioChartBar.displayName = "StudioChartBar";

export { StudioChartBar };

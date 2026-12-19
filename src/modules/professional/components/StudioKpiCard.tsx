import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import { StudioTrendBadge } from "@/modules/professional/components/StudioTrendBadge";
import { Button } from "@/components/ui";

interface StudioKpiCardProps {
  label: string;
  value: string;
  trend: string;
  hint: string;
  icon: string;
  iconWrapClass: string;
  trendIcon?: string;
  showMenu?: boolean;
}

function StudioKpiCard({
  label,
  value,
  trend,
  hint,
  icon,
  iconWrapClass,
  trendIcon,
  showMenu = true,
}: StudioKpiCardProps) {
  return (
    <StudioCard className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div
            className={`flex size-9 shrink-0 items-center justify-center rounded-full ${iconWrapClass}`}
          >
            <StudioMaterialIcon name={icon} className="text-[18px]" />
          </div>
          <span className="font-sans text-[15px] leading-5 font-semibold text-foreground">
            {label}
          </span>
        </div>
        {showMenu ? (
          <Button
            variant="plain"
            type="button"
            aria-label={`${label} options`}
            className="flex size-7 items-center justify-center rounded-full border border-outline-variant text-muted-foreground hover:bg-surface-container"
          >
            <StudioMaterialIcon name="more_horiz" className="text-[16px]" />
          </Button>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="font-sans text-[28px] leading-[34px] font-semibold tracking-[-0.4px] text-foreground">
          {value}
        </span>
        <StudioTrendBadge value={trend} icon={trendIcon} />
        <span className="font-sans text-xs leading-4 text-muted-foreground">
          {hint}
        </span>
      </div>
    </StudioCard>
  );
}

StudioKpiCard.displayName = "StudioKpiCard";

export { StudioKpiCard };

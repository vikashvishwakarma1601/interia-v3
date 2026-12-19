import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";

interface StudioTrendBadgeProps {
  value: string;
  icon?: string;
}

function StudioTrendBadge({
  value,
  icon = "trending_up",
}: StudioTrendBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-trend-up px-2 py-0.5 font-sans text-xs leading-[14px] font-medium tracking-[0.2px] text-on-trend-up">
      <StudioMaterialIcon name={icon} className="text-[13px]" />
      {value}
    </span>
  );
}

StudioTrendBadge.displayName = "StudioTrendBadge";

export { StudioTrendBadge };

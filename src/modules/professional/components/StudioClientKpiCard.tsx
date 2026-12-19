interface StudioClientKpiCardProps {
  label: string;
  value: string;
  badge: string;
  badgeClass: string;
}

function StudioClientKpiCard({
  label,
  value,
  badge,
  badgeClass,
}: StudioClientKpiCardProps) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-outline-variant/60 bg-card p-5">
      <span className="font-sans text-[15px] leading-5 font-semibold text-foreground">
        {label}
      </span>
      <div className="flex items-center gap-2.5">
        <span className="font-sans text-[28px] leading-[34px] font-semibold tracking-[-0.4px] text-foreground">
          {value}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 font-sans text-xs leading-[14px] font-medium tracking-[0.2px] ${badgeClass}`}
        >
          {badge}
        </span>
      </div>
    </article>
  );
}

StudioClientKpiCard.displayName = "StudioClientKpiCard";

export { StudioClientKpiCard };

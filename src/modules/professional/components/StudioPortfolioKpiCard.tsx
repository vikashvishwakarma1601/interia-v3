interface StudioPortfolioKpiCardProps {
  label: string;
  value: string;
  badge: string;
  badgeClass: string;
}

function StudioPortfolioKpiCard({
  label,
  value,
  badge,
  badgeClass,
}: StudioPortfolioKpiCardProps) {
  return (
    <article className="flex items-center justify-between gap-3 rounded-2xl border border-outline-variant/60 bg-card p-5">
      <div className="flex flex-col gap-1">
        <span className="font-sans text-xs leading-4 text-muted-foreground">
          {label}
        </span>
        <span className="font-sans text-[28px] leading-[34px] font-semibold tracking-[-0.4px] text-foreground">
          {value}
        </span>
      </div>
      <span
        className={`rounded-full px-3 py-1 font-sans text-xs leading-[14px] font-medium tracking-[0.2px] ${badgeClass}`}
      >
        {badge}
      </span>
    </article>
  );
}

StudioPortfolioKpiCard.displayName = "StudioPortfolioKpiCard";

export { StudioPortfolioKpiCard };

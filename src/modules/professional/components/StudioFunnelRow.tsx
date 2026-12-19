interface StudioFunnelRowProps {
  label: string;
  detail: string;
  widthClass: string;
  barClass: string;
}

function StudioFunnelRow({
  label,
  detail,
  widthClass,
  barClass,
}: StudioFunnelRowProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between font-sans text-xs leading-4">
        <span className="text-foreground">{label}</span>
        <span className="text-muted-foreground">{detail}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-surface-container">
        <div className={`h-full rounded-full ${widthClass} ${barClass}`} />
      </div>
    </div>
  );
}

StudioFunnelRow.displayName = "StudioFunnelRow";

export { StudioFunnelRow };

import { cn } from "@/lib/utils";

interface StudioStatusBadgeProps {
  label: string;
  className?: string;
}

function StudioStatusBadge({ label, className }: StudioStatusBadgeProps) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 font-sans text-xs leading-[14px] font-medium tracking-[0.2px]",
        className,
      )}
    >
      {label}
    </span>
  );
}

StudioStatusBadge.displayName = "StudioStatusBadge";

export { StudioStatusBadge };

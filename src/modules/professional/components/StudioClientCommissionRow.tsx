import type { ProfessionalCommission } from "@/mocks/professional";
import { StudioInitialsAvatar } from "@/modules/professional/components/StudioInitialsAvatar";

interface StudioClientCommissionRowProps {
  item: ProfessionalCommission;
}

function StudioClientCommissionRow({ item }: StudioClientCommissionRowProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-4 py-4 first:pt-1 last:pb-1 lg:grid-cols-12">
      <div className="flex min-w-0 items-center gap-3 lg:col-span-4">
        <StudioInitialsAvatar
          initials={item.initials}
          size="md"
          className={item.avatarClass}
        />
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-sans text-[15px] leading-5 font-semibold text-foreground">
            {item.client}
          </span>
          <span className="truncate font-sans text-xs leading-4 text-muted-foreground">
            {item.project}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-0.5 lg:col-span-3">
        <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
          {item.milestone}
        </span>
        <span className="font-sans text-xs leading-4 text-muted-foreground">
          {item.nextStep}
        </span>
      </div>
      <div className="flex flex-col gap-1 lg:col-span-3">
        <div className="flex items-center justify-between font-sans text-xs leading-4">
          <span className="text-muted-foreground">{item.feeLabel}</span>
          <span className="font-medium text-foreground">{item.feeValue}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-surface-container">
          <div
            className={`h-full rounded-full ${item.progressClass}`}
            style={{ width: `${item.progress}%` }}
          />
        </div>
      </div>
      <div className="flex lg:col-span-2 lg:justify-end">
        <span
          className={`rounded-full px-3 py-1 font-sans text-xs leading-[14px] font-medium tracking-[0.2px] ${item.statusClass}`}
        >
          {item.statusLabel}
        </span>
      </div>
    </div>
  );
}

StudioClientCommissionRow.displayName = "StudioClientCommissionRow";

export { StudioClientCommissionRow };

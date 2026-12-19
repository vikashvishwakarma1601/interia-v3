import type { ProfessionalDashboardMilestone } from "@/mocks/professional";
import { StudioInitialsAvatar } from "@/modules/professional/components/StudioInitialsAvatar";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";

interface StudioMilestoneRowProps {
  item: ProfessionalDashboardMilestone;
}

function StudioMilestoneRow({ item }: StudioMilestoneRowProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-3 py-3 first:pt-0 last:pb-0 sm:grid-cols-12">
      <div className="flex min-w-0 items-center gap-3 sm:col-span-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-container">
          <StudioMaterialIcon
            name={item.icon}
            className={`text-[18px] ${item.iconClass}`}
          />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-sans text-[15px] leading-5 font-semibold text-foreground">
            {item.title}
          </span>
          <span className="font-sans text-xs leading-4 text-muted-foreground tabular-nums">
            {item.briefId}
          </span>
        </div>
      </div>
      <div className="sm:col-span-3">
        <span className="font-sans text-xs leading-4 text-foreground">
          {item.detail}
        </span>
      </div>
      <div className="flex items-center gap-2.5 sm:col-span-4 sm:justify-end">
        <StudioInitialsAvatar
          initials={item.initials}
          className={item.avatarClass}
        />
        <span className="font-sans text-sm leading-5 text-foreground">
          {item.client}
        </span>
      </div>
    </div>
  );
}

StudioMilestoneRow.displayName = "StudioMilestoneRow";

export { StudioMilestoneRow };

"use client";

import type { ProfessionalDashboardNotification } from "@/mocks/professional";
import { cn } from "@/lib/utils";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import { Button } from "@/components/ui";

interface StudioNotificationItemProps {
  item: ProfessionalDashboardNotification;
  onSelect: (id: string) => void;
}

function StudioNotificationItem({
  item,
  onSelect,
}: StudioNotificationItemProps) {
  return (
    <li>
      <Button
        variant="plain"
        type="button"
        onClick={() => onSelect(item.id)}
        className={cn(
          "flex w-full items-start gap-3 rounded-xl px-1.5 py-3 text-left transition-colors hover:bg-surface-container-low/60",
        )}
      >
        <div
          className={cn(
            "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full",
            item.iconWrapClass,
          )}
        >
          <StudioMaterialIcon name={item.icon} className="text-[18px]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-sans text-[13px] leading-[18px] font-semibold tracking-[0.1px] text-foreground">
              {item.title}
            </span>
            {item.unread ? (
              <span className="size-2 shrink-0 rounded-full bg-sage" />
            ) : null}
          </div>
          <p className="font-sans text-xs leading-4 text-muted-foreground">
            {item.detail}
          </p>
          <span className="font-sans text-xs leading-4 text-muted-foreground/80 tabular-nums">
            {item.time}
          </span>
        </div>
      </Button>
    </li>
  );
}

StudioNotificationItem.displayName = "StudioNotificationItem";

export { StudioNotificationItem };

import type { Icon as PhosphorIcon } from "@/icons/phosphor";
import { HouseLine } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

interface RoomOption {
  id: string;
  title: string;
  subtitle: string;
  icon: PhosphorIcon;
}

interface BudgetRoomTypeGridProps {
  options: RoomOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  title: string;
  description: string;
  titleIcon?: PhosphorIcon;
  className?: string;
}

function BudgetRoomTypeGrid({
  options,
  selectedId,
  onSelect,
  title,
  description,
  titleIcon = HouseLine,
  className,
}: BudgetRoomTypeGridProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Icon icon={titleIcon} size="md" className="text-foreground" />
          <Typography
            variant="headline4"
            color="default"
            className=" text-foreground"
            as="h4"
          >
            {title}
          </Typography>
        </div>
        <Typography
          variant="body"
          color="muted"
          className="text-muted-foreground"
          as="p"
        >
          {description}
        </Typography>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {options.map((opt) => {
          const selected = opt.id === selectedId;
          return (
            <Button
              variant="plain"
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className={cn(
                "flex flex-col gap-4 rounded-xl border p-5 text-left shadow-sm transition-colors cursor-pointer",
                selected
                  ? "border-2 border-primary bg-primary/[0.05]"
                  : "border border-border bg-card hover:border-border",
              )}
            >
              <div className="flex h-7 items-center">
                <Icon icon={opt.icon} size="lg" className="text-foreground" />
              </div>
              <div className="flex flex-col gap-1">
                <Typography
                  variant="bodyBold"
                  color="default"
                  className="text-base text-foreground"
                  as="span"
                >
                  {opt.title}
                </Typography>
                <Typography
                  variant="caption"
                  color="muted"
                  className="text-muted-foreground"
                  as="span"
                >
                  {opt.subtitle}
                </Typography>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
}

BudgetRoomTypeGrid.displayName = "BudgetRoomTypeGrid";

export { BudgetRoomTypeGrid };

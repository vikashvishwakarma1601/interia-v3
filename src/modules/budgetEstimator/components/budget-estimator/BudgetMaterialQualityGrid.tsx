import { Crown, Diamond, Sparkle } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

const ICONS = {
  essential: Sparkle,
  premium: Diamond,
  luxury: Crown,
} as const;

interface MaterialOption {
  id: string;
  title: string;
  subtitle: string;
}

interface BudgetMaterialQualityGridProps {
  options: MaterialOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  title: string;
  description: string;
  className?: string;
}

function BudgetMaterialQualityGrid({
  options,
  selectedId,
  onSelect,
  title,
  description,
  className,
}: BudgetMaterialQualityGridProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Icon icon={Diamond} size="md" className="text-foreground" />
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
      <div className="grid gap-4 md:grid-cols-3">
        {options.map((opt) => {
          const selected = opt.id === selectedId;
          const IconComp = ICONS[opt.id as keyof typeof ICONS] ?? Sparkle;
          return (
            <Button
              variant="plain"
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className={cn(
                "flex items-center gap-4 rounded-xl border p-4 text-left transition-colors cursor-pointer",
                selected
                  ? "border-2 border-primary bg-primary/[0.05]"
                  : "border border-border bg-card hover:border-border",
              )}
            >
              <div
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full",
                  selected ? "bg-primary" : "bg-muted",
                )}
              >
                <Icon
                  icon={IconComp}
                  size="sm"
                  className={selected ? "text-white" : "text-foreground"}
                />
              </div>
              <div className="min-w-0 flex flex-col gap-0">
                <Typography
                  variant="bodyBold"
                  color={selected ? "primary" : "default"}
                  className={cn("text-base", selected && "text-primary")}
                  as="span"
                >
                  {opt.title}
                </Typography>
                <Typography
                  variant="caption"
                  color="muted"
                  className={cn(
                    selected ? "text-primary/70" : "text-muted-foreground",
                  )}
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

BudgetMaterialQualityGrid.displayName = "BudgetMaterialQualityGrid";

export { BudgetMaterialQualityGrid };

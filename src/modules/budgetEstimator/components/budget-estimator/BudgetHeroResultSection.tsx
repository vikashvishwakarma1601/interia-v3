import { Tag } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface BudgetHeroResultSectionProps {
  badgeLabel: string;
  eyebrow: string;
  rangeLabel: string;
  summaryLines: [string, string];
  className?: string;
}

function BudgetHeroResultSection({
  badgeLabel,
  eyebrow,
  rangeLabel,
  summaryLines,
  className,
}: BudgetHeroResultSectionProps) {
  return (
    <section
      className={cn(
        "rounded-xl border border-primary/10 bg-card p-8 shadow-sm",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1">
          <Icon icon={Tag} size="sm" color="primary" weight="bold" />
          <Typography variant="bodySmallBold" color="primary" as="span">
            {badgeLabel}
          </Typography>
        </div>
        <Typography
          variant="subtitle1"
          color="muted"
          className="text-lg font-medium text-muted-foreground"
          as="p"
        >
          {eyebrow}
        </Typography>
        <Typography
          variant="headline1"
          className="font-bold tracking-tight text-foreground "
          as="p"
        >
          {rangeLabel}
        </Typography>
        <div className="max-w-lg">
          <Typography
            variant="body"
            color="muted"
            className="text-muted-foreground"
            as="p"
          >
            {summaryLines[0]}
          </Typography>
          <Typography
            variant="body"
            color="muted"
            className="text-muted-foreground"
            as="p"
          >
            {summaryLines[1]}
          </Typography>
        </div>
      </div>
    </section>
  );
}

BudgetHeroResultSection.displayName = "BudgetHeroResultSection";

export { BudgetHeroResultSection };

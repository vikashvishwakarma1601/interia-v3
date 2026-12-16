import { FloppyDisk, MagnifyingGlass } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Button } from "@/components/ui";

interface BudgetResultsActionsProps {
  onFindDesigners?: () => void;
  onSaveEstimate?: () => void;
  className?: string;
}

function BudgetResultsActions({
  onFindDesigners,
  onSaveEstimate,
  className,
}: BudgetResultsActionsProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-4 pt-4 pb-12 sm:flex-row sm:items-center",
        className,
      )}
    >
      <Button
        type="button"
        variant="primary"
        size="md"
        leftIcon={
          <Icon
            icon={MagnifyingGlass}
            size="md"
            color="inherit"
            className="text-white"
          />
        }
        onClick={onFindDesigners}
      >
        Find Designers for this Budget
      </Button>
      <Button
        type="button"
        variant="outline"
        size="md"
        leftIcon={
          <Icon
            icon={FloppyDisk}
            size="md"
            color="primary"
            className="text-primary"
          />
        }
        onClick={onSaveEstimate}
      >
        Save Estimate
      </Button>
    </div>
  );
}

BudgetResultsActions.displayName = "BudgetResultsActions";

export { BudgetResultsActions };

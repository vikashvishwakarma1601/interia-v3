import { ArrowLeft } from "lucide-react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

interface BudgetQuestionFooterActionsProps {
  onBack: () => void;
  onContinue: () => void;
  hint?: string;
  continueLabel: string;
  className?: string;
}

function BudgetQuestionFooterActions({
  onBack,
  onContinue,
  hint,
  continueLabel,
  className,
}: BudgetQuestionFooterActionsProps) {
  return (
    <div className={cn("border-t border-border pt-4", className)}>
      <div className="flex flex-col gap-6 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          size="md"
          onClick={onBack}
          className=" shrink-0 rounded-xl border-primary/20 "
          leftIcon={<Icon icon={ArrowLeft} size="sm" color="inherit" />}
        >
          Back
        </Button>
        <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
          {hint ? (
            <Typography
              variant="caption"
              color="muted"
              className="text-muted-foreground"
              as="p"
            >
              {hint}
            </Typography>
          ) : null}

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={onContinue}
            className="rounded-xl"
          >
            {continueLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

BudgetQuestionFooterActions.displayName = "BudgetQuestionFooterActions";

export { BudgetQuestionFooterActions };

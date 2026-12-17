import { cn } from "@/lib/utils";

import { Progress, Typography } from "@/components/ui";

interface BudgetEstimatorQuestionProgressProps {
  stepLabel: string;
  title: string;
  percentLabel: string;
  currentStep: number;
  totalSteps: number;
  className?: string;
}

function BudgetEstimatorQuestionProgress({
  stepLabel,
  title,
  percentLabel,
  currentStep,
  totalSteps,
  className,
}: BudgetEstimatorQuestionProgressProps) {
  return (
    <div className={cn("flex w-full flex-col gap-4 pb-10", className)}>
      <div className="flex items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <Typography
            variant="bodySmallBold"
            color="primary"
            className="text-xs font-bold uppercase tracking-wider"
            as="p"
          >
            {stepLabel}
          </Typography>
          <Typography
            variant="headline3"
            color="default"
            className="font-bold leading-none tracking-tight text-foreground "
            as="h1"
          >
            {title}
          </Typography>
        </div>
        <Typography
          variant="subtitle1"
          color="muted"
          className="shrink-0 text-lg text-muted-foreground"
          as="span"
        >
          {percentLabel}
        </Typography>
      </div>
      <Progress
        value={currentStep}
        max={totalSteps}
        size="lg"
        className="h-3 bg-primary/10"
      />
    </div>
  );
}

BudgetEstimatorQuestionProgress.displayName = "BudgetEstimatorQuestionProgress";

export { BudgetEstimatorQuestionProgress };

import { cn } from "@/lib/utils";

import { Typography } from "@/components/ui";

interface DividerWithTextProps {
  text: string;
  className?: string;
}

function DividerWithText({ text, className }: DividerWithTextProps) {
  return (
    <div className={cn("relative flex items-center", className)}>
      <div className="flex-1 border-t border-slate-200" />
      <div className="bg-background px-4">
        <Typography variant="bodySmallMedium" color="muted">
          {text}
        </Typography>
      </div>
      <div className="flex-1 border-t border-slate-200" />
    </div>
  );
}

DividerWithText.displayName = "DividerWithText";

export { DividerWithText };
export type { DividerWithTextProps };

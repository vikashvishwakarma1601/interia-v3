import { CircleQuestionMark } from "lucide-react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface NeedHelpCardProps {
  email?: string;
  className?: string;
}

function NeedHelpCard({
  email = "support@example.com",
  className,
}: NeedHelpCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-100 bg-slate-100/50 p-5 my-4",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <Icon
            icon={CircleQuestionMark}
            size="md"
            color="inherit"
            className="text-primary"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Typography variant="bodySmallBold" color="default">
            Need help?
          </Typography>
          <Typography variant="caption" color="muted">
            If you are having trouble verifying your email address, please
            contact our support team at{" "}
            <a
              href={`mailto:${email}`}
              className="font-medium text-primary hover:underline"
            >
              {email}
            </a>
          </Typography>
        </div>
      </div>
    </div>
  );
}

NeedHelpCard.displayName = "NeedHelpCard";

export { NeedHelpCard };
export type { NeedHelpCardProps };

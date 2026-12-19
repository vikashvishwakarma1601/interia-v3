import type { ButtonHTMLAttributes, Ref } from "react";

import { cn } from "@/lib/utils";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import { Button } from "@/components/ui";

interface StudioIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  label: string;
  iconClassName?: string;
  badge?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

function StudioIconButton({
  icon,
  label,
  iconClassName,
  badge = false,
  className,
  type = "button",
  ref,
  ...props
}: StudioIconButtonProps) {
  return (
    <Button
      variant="plain"
      ref={ref}
      type={type}
      aria-label={label}
      className={cn(
        "relative flex size-11 items-center justify-center rounded-full border border-outline-variant/60 bg-card text-foreground hover:bg-surface-container-low",
        className,
      )}
      {...props}
    >
      <StudioMaterialIcon
        name={icon}
        className={cn("text-[20px]", iconClassName)}
      />
      {badge ? (
        <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-destructive" />
      ) : null}
    </Button>
  );
}

StudioIconButton.displayName = "StudioIconButton";

export { StudioIconButton };

"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";

interface SocialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  children: React.ReactNode;
}

const SocialButton = React.forwardRef<HTMLButtonElement, SocialButtonProps>(
  ({ icon, children, className, ...props }, ref) => {
    return (
      <Button
        variant="plain"
        ref={ref}
        type="button"
        className={cn(
          "flex w-full cursor-pointer items-center justify-center gap-3",
          "rounded-lg border border-border bg-card px-4 py-2.5",
          "text-sm font-semibold text-foreground",
          "transition-all duration-200",
          "hover:bg-muted hover:shadow-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-40",
          className,
        )}
        {...props}
      >
        <span className="flex size-5 shrink-0 items-center justify-center">
          {icon}
        </span>
        {children}
      </Button>
    );
  },
);

SocialButton.displayName = "SocialButton";

export { SocialButton };
export type { SocialButtonProps };

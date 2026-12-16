import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  cn(
    "inline-flex items-center gap-1.5",
    "font-medium whitespace-nowrap",
    "rounded-full border",
    "transition-colors duration-150",
  ),
  {
    variants: {
      variant: {
        default: "border-foreground/10 bg-foreground/5 text-foreground/70",
        primary: "border-primary/20 bg-primary/10 text-primary",
        success: cn(
          "border-emerald-200 bg-emerald-50 text-emerald-700",
          "dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
        ),
        warning: cn(
          "border-amber-200 bg-amber-50 text-amber-700",
          "dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300",
        ),
        destructive: cn(
          "border-red-200 bg-red-50 text-red-700",
          "dark:border-red-800 dark:bg-red-950 dark:text-red-300",
        ),
        outline: "border-foreground/15 bg-transparent text-foreground/70",
      },
      size: {
        sm: "h-5 px-2 text-[10px]",
        md: "h-6 px-2.5 text-xs",
        lg: "h-7 px-3 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

/* ------------------------------------------------------------------ */
/*  Status dot                                                        */
/* ------------------------------------------------------------------ */

const dotColorMap = {
  default: "bg-foreground/40",
  primary: "bg-primary",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  destructive: "bg-red-500",
  outline: "bg-foreground/40",
} as const;

/* ------------------------------------------------------------------ */
/*  Badge                                                             */
/* ------------------------------------------------------------------ */

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants> & {
    dot?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
  };

function Badge({
  variant = "default",
  size,
  dot,
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant, size, className }))}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "size-1.5 shrink-0 rounded-full",
            dotColorMap[variant ?? "default"],
          )}
          aria-hidden
        />
      )}
      {!dot && leftIcon && (
        <span className="shrink-0 [&_svg]:size-3">{leftIcon}</span>
      )}
      {children}
      {rightIcon && (
        <span className="shrink-0 [&_svg]:size-3">{rightIcon}</span>
      )}
    </span>
  );
}

Badge.displayName = "Badge";

export { Badge, badgeVariants };
export type { BadgeProps };

"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva(
  cn(
    "flex items-center gap-3 rounded-lg bg-card p-4",
    "border-l-4",
    "shadow-sm",
  ),
  {
    variants: {
      variant: {
        success: "border-l-success",
        error: "border-l-destructive",
        warning: "border-l-warning",
        info: "border-l-primary",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  },
);

const iconMap = {
  success: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className="text-success"
    >
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path
        d="M6 10L9 13L14 7"
        stroke="var(--success-foreground)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  error: (
    <svg
      width="22"
      height="19"
      viewBox="0 0 22 19"
      fill="none"
      className="text-destructive"
    >
      <path d="M11 0L22 19H0L11 0Z" fill="currentColor" />
      <path
        d="M10 7V11H12V7H10ZM10 13V15H12V13H10Z"
        fill="var(--destructive-foreground)"
      />
    </svg>
  ),
  warning: (
    <svg
      width="22"
      height="19"
      viewBox="0 0 22 19"
      fill="none"
      className="text-warning"
    >
      <path d="M11 0L22 19H0L11 0Z" fill="currentColor" />
      <path
        d="M10 7V11H12V7H10ZM10 13V15H12V13H10Z"
        fill="var(--warning-foreground)"
      />
    </svg>
  ),
  info: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className="text-primary"
    >
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path
        d="M9 9H11V14H9V9ZM9 6H11V8H9V6Z"
        fill="var(--primary-foreground)"
      />
    </svg>
  ),
};

type AlertVariant = "success" | "error" | "warning" | "info";

type AlertProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof alertVariants> & {
    title: string;
    description?: string;
    icon?: React.ReactNode;
  };

function Alert({
  variant = "info",
  title,
  description,
  icon,
  className,
  ...props
}: AlertProps) {
  const resolvedIcon = icon ?? iconMap[variant as AlertVariant];

  return (
    <div
      role="alert"
      className={cn(alertVariants({ variant, className }))}
      {...props}
    >
      {resolvedIcon && <div className="shrink-0">{resolvedIcon}</div>}

      <div className="flex flex-col gap-px">
        <p className="text-xs font-bold uppercase tracking-[0.025em] text-foreground">
          {title}
        </p>
        {description && (
          <p className="text-[11px] text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}

Alert.displayName = "Alert";

export { Alert, alertVariants };
export type { AlertProps };

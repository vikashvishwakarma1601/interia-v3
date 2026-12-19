"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  cn(
    "inline-flex shrink-0 items-center justify-center gap-2",
    "font-sans font-semibold whitespace-nowrap tracking-[0.04em]",
    "rounded-full cursor-pointer",
    "transition-[background-color,color,transform,opacity] duration-500 ease-decore",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ),
  {
    variants: {
      variant: {
        primary: cn(
          "bg-primary text-primary-foreground uppercase",
          "hover:bg-primary-hover",
          "active:scale-[0.98]",
          "disabled:bg-primary/40 disabled:text-primary-foreground/60",
        ),
        secondary: cn(
          "bg-secondary text-secondary-foreground uppercase",
          "hover:bg-accent",
          "active:scale-[0.98]",
          "disabled:bg-muted disabled:text-muted-foreground",
        ),
        outline: cn(
          "border border-foreground/25 bg-transparent text-foreground uppercase",
          "hover:bg-foreground/5",
          "active:scale-[0.98]",
          "disabled:border-border disabled:text-muted-foreground",
        ),
        ghost: cn(
          "bg-transparent text-foreground",
          "hover:bg-muted",
          "active:scale-[0.98]",
          "disabled:text-muted-foreground",
        ),
        destructive: cn(
          "bg-destructive text-destructive-foreground uppercase",
          "hover:bg-destructive/90",
          "active:scale-[0.98]",
          "disabled:bg-destructive/40 disabled:text-destructive-foreground/60",
        ),
        link: cn(
          "text-foreground normal-case tracking-normal underline-offset-4",
          "hover:underline",
          "disabled:text-muted-foreground",
        ),
        /** Preserves caller classNames for custom controls (tabs, chips, icon hits). */
        plain: "",
      },
      size: {
        sm: "h-10 px-5 text-[0.6875rem] [&_svg:not([class*=size-])]:size-3.5",
        md: "h-11 px-7 text-[0.8125rem] [&_svg:not([class*=size-])]:size-4",
        lg: "h-12 px-8 text-sm [&_svg:not([class*=size-])]:size-4",
        icon: "size-11 p-0 [&_svg:not([class*=size-])]:size-5",
        "icon-sm": "size-9 p-0 [&_svg:not([class*=size-])]:size-4",
        "icon-lg": "size-14 p-0 [&_svg:not([class*=size-])]:size-6",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
  };

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant,
      size,
      fullWidth,
      asChild = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      className,
      ...props
    },
    ref,
  ) => {
    if (variant === "plain") {
      if (asChild) {
        return (
          <Slot.Root ref={ref} className={className} {...props}>
            {children}
          </Slot.Root>
        );
      }

      return (
        <button
          ref={ref}
          type="button"
          disabled={disabled || isLoading}
          aria-busy={isLoading || undefined}
          className={className}
          {...props}
        >
          {leftIcon}
          {children}
          {rightIcon}
        </button>
      );
    }

    const classes = cn(buttonVariants({ variant, size, fullWidth, className }));

    if (asChild) {
      return (
        <Slot.Root ref={ref} className={classes} {...props}>
          {children}
        </Slot.Root>
      );
    }

    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={classes}
        {...props}
      >
        {isLoading ? (
          <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
export type { ButtonProps };

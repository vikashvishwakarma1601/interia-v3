"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  cn(
    "inline-flex shrink-0 items-center justify-center gap-2",
    "font-bold whitespace-nowrap",
    "rounded-lg cursor-pointer",
    "transition-all duration-200 ease-in-out",
    "outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "disabled:pointer-events-none",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ),
  {
    variants: {
      variant: {
        primary: cn(
          "bg-primary text-white",
          "shadow-[0px_10px_15px_-3px_rgba(238,95,47,0.2),0px_4px_6px_-4px_rgba(238,95,47,0.2)]",
          "hover:shadow-[0px_20px_25px_-5px_rgba(238,95,47,0.3),0px_8px_10px_-6px_rgba(238,95,47,0.3)]",
          "active:scale-95 active:bg-primary/90",
          "focus-visible:ring-primary/50",
          "disabled:bg-primary/40 disabled:text-white/60 disabled:shadow-none",
        ),
        secondary: cn(
          "bg-primary/15 text-primary",
          "hover:bg-primary/20",
          "active:scale-95 active:bg-primary/25",
          "focus-visible:ring-primary/50",
          "disabled:bg-primary/5 disabled:text-primary/40",
        ),
        outline: cn(
          "border-2 border-primary text-primary bg-transparent",
          "hover:bg-primary/5",
          "active:scale-95 active:bg-primary/10",
          "focus-visible:ring-primary/50",
          "disabled:border-slate-200 disabled:text-slate-300 disabled:bg-transparent",
        ),
        ghost: cn(
          "text-slate-600 bg-transparent",
          "hover:bg-primary/5 hover:text-primary",
          "active:scale-95 active:bg-primary/10 active:text-primary",
          "focus-visible:ring-primary/50",
          "disabled:text-slate-300 disabled:bg-transparent",
        ),
        destructive: cn(
          "bg-red-600 text-white",
          "shadow-[0px_10px_15px_-3px_rgba(220,38,38,0.2),0px_4px_6px_-4px_rgba(220,38,38,0.2)]",
          "hover:scale-105 hover:bg-red-700 hover:shadow-[0px_20px_25px_-5px_rgba(220,38,38,0.3),0px_8px_10px_-6px_rgba(220,38,38,0.3)]",
          "active:scale-95 active:bg-red-600/90",
          "focus-visible:ring-red-500",
          "disabled:bg-red-600/40 disabled:text-white/60 disabled:shadow-none",
        ),
        link: cn(
          "text-primary underline-offset-4",
          "hover:underline",
          "focus-visible:ring-primary/50",
          "disabled:text-primary/40",
        ),
      },
      size: {
        sm: "h-8 px-4 text-xs rounded-md uppercase tracking-wider [&_svg:not([class*=size-])]:size-3.5",
        md: "h-12 px-8 text-sm rounded-lg [&_svg:not([class*=size-])]:size-4",
        lg: "px-10 py-5 text-lg rounded-xl [&_svg:not([class*=size-])]:size-5",
        icon: "size-11 p-3 rounded-lg [&_svg:not([class*=size-])]:size-5",
        "icon-sm": "size-9 p-2.5 rounded-md [&_svg:not([class*=size-])]:size-4",
        "icon-lg": "size-14 p-4 rounded-xl [&_svg:not([class*=size-])]:size-6",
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

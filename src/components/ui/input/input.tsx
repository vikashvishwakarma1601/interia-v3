"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const inputVariants = cva(
  cn(
    "flex w-full border border-transparent bg-input text-foreground",
    "rounded-full shadow-soft",
    "font-sans font-normal",
    "transition-[background-color,border-color,box-shadow] duration-500 ease-decore",
    "placeholder:text-muted-foreground/70",
    "outline-none",
    "hover:border-border",
    "focus:border-foreground focus:bg-card focus:shadow-none",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40",
  ),
  {
    variants: {
      inputSize: {
        sm: "h-10 px-3 text-sm",
        md: "h-12 px-4 text-base focus:px-[14px]",
        lg: "h-14 px-5 text-lg focus:px-[18px]",
      },
      isInvalid: {
        true: cn(
          "border border-destructive bg-destructive/10 text-destructive",
          "placeholder:text-destructive/50",
          "focus:border-destructive focus:bg-destructive/10",
        ),
      },
    },
    defaultVariants: {
      inputSize: "md",
    },
  },
);

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> &
  VariantProps<typeof inputVariants> & {
    label?: string;
    hint?: string;
    error?: string;
    leftElement?: React.ReactNode;
    rightElement?: React.ReactNode;
    /** `plain` keeps the native field chrome so custom layouts do not shift. */
    appearance?: "default" | "plain";
  };

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      inputSize,
      isInvalid,
      label,
      hint,
      error,
      leftElement,
      rightElement,
      className,
      id,
      appearance = "default",
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const hasError = isInvalid || !!error;
    const isPlain = appearance === "plain";

    const describedBy = [
      error ? `${inputId}-error` : null,
      hint && !error ? `${inputId}-hint` : null,
    ]
      .filter(Boolean)
      .join(" ");

    const inputElement = (
      <input
        ref={ref}
        id={inputId}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy || undefined}
        className={
          isPlain
            ? className
            : cn(
              inputVariants({ inputSize, isInvalid: hasError }),
              leftElement && "pl-12 focus:pl-[46px]",
              rightElement && "pr-12 focus:pr-[46px]",
              className,
            )
        }
        {...props}
      />
    );

    if (isPlain && !label && !hint && !error && !leftElement && !rightElement) {
      return inputElement;
    }

    const field = (
      <div className="relative">
        {leftElement && (
          <div
            className={cn(
              "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2",
              "text-muted-foreground [&_svg]:size-5",
            )}
          >
            {leftElement}
          </div>
        )}

        {inputElement}

        {rightElement && (
          <div
            className={cn(
              "absolute right-4 top-1/2 -translate-y-1/2",
              "text-muted-foreground [&_svg]:size-5",
            )}
          >
            {rightElement}
          </div>
        )}
      </div>
    );

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={inputId}
            className="px-1 text-[0.6875rem] font-medium uppercase tracking-[0.04em] text-muted-foreground"
          >
            {label}
          </label>
        )}

        {field}

        {error && (
          <div
            id={`${inputId}-error`}
            className="flex items-center gap-1 px-1 text-destructive"
            role="alert"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className="shrink-0"
            >
              <path
                d="M6 1C3.24 1 1 3.24 1 6C1 8.76 3.24 11 6 11C8.76 11 11 8.76 11 6C11 3.24 8.76 1 6 1ZM6.5 8.5H5.5V7.5H6.5V8.5ZM6.5 6.5H5.5V3.5H6.5V6.5Z"
                fill="currentColor"
              />
            </svg>
            <p className="text-[0.6875rem] font-medium">{error}</p>
          </div>
        )}

        {!error && hint && (
          <p className="px-1 text-xs text-muted-foreground">{hint}</p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export { Input, inputVariants };
export type { InputProps };

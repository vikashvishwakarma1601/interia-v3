"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const inputVariants = cva(
  cn(
    "flex w-full bg-[#f1eeee] text-[#221510]",
    "rounded-lg",
    "font-normal font-[family-name:var(--font-manrope)]",
    "transition-all duration-200 ease-in-out",
    "placeholder:text-[#59413a]/40",
    "outline-none",
    "hover:bg-[#ebe7e6] hover:shadow-[0px_0px_0px_1px_rgba(238,95,47,0.2)]",
    "focus:border-2 focus:border-primary focus:bg-white focus:shadow-none",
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
          "border-2 border-[#ba1a1a] bg-[rgba(255,218,214,0.2)] text-[#ba1a1a]",
          "placeholder:text-[#ba1a1a]/40",
          "focus:border-[#ba1a1a] focus:bg-[rgba(255,218,214,0.2)]",
          "px-[14px]",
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
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const hasError = isInvalid || !!error;

    const describedBy = [
      error ? `${inputId}-error` : null,
      hint && !error ? `${inputId}-hint` : null,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={inputId}
            className="px-1 text-[10px] font-bold uppercase tracking-[1px] text-[#59413a]"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {leftElement && (
            <div
              className={cn(
                "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2",
                "text-[#59413a] [&_svg]:size-5",
              )}
            >
              {leftElement}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy || undefined}
            className={cn(
              inputVariants({ inputSize, isInvalid: hasError, className }),
              leftElement && "pl-12 focus:pl-[46px]",
              rightElement && "pr-12 focus:pr-[46px]",
            )}
            {...props}
          />

          {rightElement && (
            <div
              className={cn(
                "absolute right-4 top-1/2 -translate-y-1/2",
                "text-[#59413a] [&_svg]:size-5",
              )}
            >
              {rightElement}
            </div>
          )}
        </div>

        {error && (
          <div
            id={`${inputId}-error`}
            className="flex items-center gap-1 px-1"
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
                fill="#BA1A1A"
              />
            </svg>
            <p className="text-[10px] font-medium text-[#ba1a1a]">{error}</p>
          </div>
        )}

        {!error && hint && (
          <p className="px-1 text-xs text-[#59413a]/60">{hint}</p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export { Input, inputVariants };
export type { InputProps };

"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const textareaVariants = cva(
  cn(
    "flex w-full bg-[#f1eeee] text-[#221510]",
    "rounded-lg",
    "font-normal font-[family-name:var(--font-manrope)]",
    "transition-all duration-200 ease-in-out",
    "placeholder:text-[#59413a]/40",
    "outline-none resize-y",
    "hover:bg-[#ebe7e6] hover:shadow-[0px_0px_0px_1px_rgba(238,95,47,0.2)]",
    "focus:border-2 focus:border-primary focus:bg-white focus:shadow-none focus:p-[14px]",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40",
  ),
  {
    variants: {
      textareaSize: {
        sm: "p-3 text-sm min-h-20",
        md: "p-4 text-base min-h-32",
        lg: "p-5 text-lg min-h-44",
      },
      isInvalid: {
        true: cn(
          "border-2 border-[#ba1a1a] bg-[rgba(255,218,214,0.2)] text-[#ba1a1a]",
          "placeholder:text-[#ba1a1a]/40",
          "focus:border-[#ba1a1a] focus:bg-[rgba(255,218,214,0.2)]",
          "p-[14px]",
        ),
      },
    },
    defaultVariants: {
      textareaSize: "md",
    },
  },
);

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> &
  VariantProps<typeof textareaVariants> & {
    label?: string;
    hint?: string;
    error?: string;
  };

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { textareaSize, isInvalid, label, hint, error, className, id, ...props },
    ref,
  ) => {
    const generatedId = React.useId();
    const textareaId = id || generatedId;
    const hasError = isInvalid || !!error;

    const describedBy = [
      error ? `${textareaId}-error` : null,
      hint && !error ? `${textareaId}-hint` : null,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={textareaId}
            className="px-1 text-[10px] font-bold uppercase tracking-[1px] text-[#59413a]"
          >
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy || undefined}
          className={cn(
            textareaVariants({ textareaSize, isInvalid: hasError, className }),
          )}
          {...props}
        />

        {error && (
          <div
            id={`${textareaId}-error`}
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

Textarea.displayName = "Textarea";

export { Textarea, textareaVariants };
export type { TextareaProps };

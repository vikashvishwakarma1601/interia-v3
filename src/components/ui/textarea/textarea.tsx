"use client";

import * as React from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const textareaVariants = cva(
  cn(
    "flex w-full border border-transparent bg-input text-foreground",
    "rounded-card",
    "font-sans font-normal",
    "transition-[background-color,border-color,box-shadow] duration-500 ease-decore",
    "placeholder:text-muted-foreground/70",
    "outline-none resize-y",
    "hover:border-border",
    "focus:border-foreground focus:bg-card focus:shadow-none",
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
          "border border-destructive bg-destructive/10 text-destructive",
          "placeholder:text-destructive/50",
          "focus:border-destructive focus:bg-destructive/10",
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
    /** `plain` keeps the native field chrome so custom layouts do not shift. */
    appearance?: "default" | "plain";
  };

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      textareaSize,
      isInvalid,
      label,
      hint,
      error,
      className,
      id,
      appearance = "default",
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const textareaId = id || generatedId;
    const hasError = isInvalid || !!error;
    const isPlain = appearance === "plain";

    const describedBy = [
      error ? `${textareaId}-error` : null,
      hint && !error ? `${textareaId}-hint` : null,
    ]
      .filter(Boolean)
      .join(" ");

    const field = (
      <textarea
        ref={ref}
        id={textareaId}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy || undefined}
        className={
          isPlain
            ? className
            : cn(
              textareaVariants({
                textareaSize,
                isInvalid: hasError,
                className,
              }),
            )
        }
        {...props}
      />
    );

    if (isPlain && !label && !hint && !error) {
      return field;
    }

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={textareaId}
            className="px-1 text-[0.6875rem] font-medium uppercase tracking-[0.04em] text-muted-foreground"
          >
            {label}
          </label>
        )}

        {field}

        {error && (
          <div
            id={`${textareaId}-error`}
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

Textarea.displayName = "Textarea";

export { Textarea, textareaVariants };
export type { TextareaProps };

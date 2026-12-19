"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { Typography, Label } from "@/components/ui";

interface OnboardingFormFieldProps {
  label: string;
  hint?: string;
  htmlFor?: string;
  className?: string;
  children: React.ReactNode;
}

function OnboardingFormField({
  label,
  hint,
  htmlFor,
  className,
  children,
}: OnboardingFormFieldProps) {
  const generatedId = React.useId();
  const controlId = htmlFor ?? generatedId;

  const labeledChild =
    React.isValidElement(children) && htmlFor === undefined
      ? React.cloneElement(children as React.ReactElement<{ id?: string }>, {
          id:
            (children as React.ReactElement<{ id?: string }>).props.id ??
            controlId,
        })
      : children;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={controlId} className="block">
        <Typography
          variant="bodySmallBold"
          color="default"
          className="text-foreground"
          as="span"
        >
          {label}
        </Typography>
      </Label>
      {labeledChild}
      {hint ? (
        <Typography
          variant="caption"
          color="muted"
          className="text-muted-foreground"
        >
          {hint}
        </Typography>
      ) : null}
    </div>
  );
}

OnboardingFormField.displayName = "OnboardingFormField";

export { OnboardingFormField };
export type { OnboardingFormFieldProps };

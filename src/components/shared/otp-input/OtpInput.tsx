"use client";

import * as React from "react";

import { OTPInput, SlotProps } from "input-otp";

import { cn } from "@/lib/utils";

interface OtpInputProps {
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

function Slot({ char, hasFakeCaret, isActive }: SlotProps) {
  return (
    <div
      className={cn(
        "flex size-12 items-center justify-center rounded-xl border-2 text-lg font-bold sm:size-14 sm:text-xl",
        "transition-all duration-200",
        isActive
          ? "border-primary bg-white shadow-sm"
          : "border-slate-200 bg-white",
        !isActive && !char && "border-slate-200",
      )}
    >
      {char && <span className="text-foreground">{char}</span>}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-6 w-px animate-pulse bg-primary" />
        </div>
      )}
    </div>
  );
}

function OtpInputComponent({
  length = 6,
  value,
  onChange,
  disabled,
  className,
}: OtpInputProps) {
  return (
    <OTPInput
      maxLength={length}
      value={value}
      onChange={onChange}
      disabled={disabled}
      containerClassName={cn("flex items-center gap-2 sm:gap-3", className)}
      render={({ slots }) => (
        <>
          {slots.map((slot, idx) => (
            <Slot key={idx} {...slot} />
          ))}
        </>
      )}
    />
  );
}

OtpInputComponent.displayName = "OtpInput";

export { OtpInputComponent as OtpInput };
export type { OtpInputProps };

"use client";

import * as React from "react";

import { CreditCard, Wallet } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

export type ConsultationPaymentMethod = "card" | "wallet";

export interface ConsultationPaymentMethodToggleProps {
  value: ConsultationPaymentMethod;
  onValueChange: (value: ConsultationPaymentMethod) => void;
  className?: string;
}

function ConsultationPaymentMethodToggle({
  value,
  onValueChange,
  className,
}: ConsultationPaymentMethodToggleProps) {
  return (
    <div
      className={cn("flex w-full flex-col gap-4", className)}
      role="radiogroup"
      aria-label="Payment method"
    >
      <Typography
        variant="headline4"
        color="default"
        className="text-foreground"
        as="h3"
      >
        Payment method
      </Typography>

      <div className="grid gap-4 sm:grid-cols-2">
        <Button
          variant="plain"
          type="button"
          role="radio"
          aria-checked={value === "card"}
          onClick={() => onValueChange("card")}
          className={cn(
            "flex min-h-14 items-center gap-3 rounded-xl border-2 bg-card px-4 py-3 text-left transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
            value === "card"
              ? "border-primary shadow-sm"
              : "border-border hover:border-primary/30",
          )}
        >
          <span
            className={cn(
              "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
              value === "card" ? "border-primary" : "border-border",
            )}
            aria-hidden
          >
            {value === "card" ? (
              <span className="size-2.5 rounded-full bg-primary" />
            ) : null}
          </span>
          <Icon
            icon={CreditCard}
            size="md"
            color="inherit"
            className="text-primary"
          />
          <Typography
            variant="bodySmallBold"
            className="text-foreground"
            as="span"
          >
            Credit card
          </Typography>
        </Button>

        <Button
          variant="plain"
          type="button"
          role="radio"
          aria-checked={value === "wallet"}
          onClick={() => onValueChange("wallet")}
          className={cn(
            "flex min-h-14 items-center gap-3 rounded-xl border-2 bg-card px-4 py-3 text-left transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
            value === "wallet"
              ? "border-primary shadow-sm"
              : "border-border hover:border-primary/30",
          )}
        >
          <span
            className={cn(
              "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
              value === "wallet" ? "border-primary" : "border-border",
            )}
            aria-hidden
          >
            {value === "wallet" ? (
              <span className="size-2.5 rounded-full bg-primary" />
            ) : null}
          </span>
          <Icon
            icon={Wallet}
            size="md"
            color="inherit"
            className="text-primary"
          />
          <Typography
            variant="bodySmallBold"
            className="text-foreground"
            as="span"
          >
            Digital wallet
          </Typography>
        </Button>
      </div>
    </div>
  );
}

ConsultationPaymentMethodToggle.displayName = "ConsultationPaymentMethodToggle";

export { ConsultationPaymentMethodToggle };

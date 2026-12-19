"use client";

import * as React from "react";

import { Lock } from "@/icons/phosphor";
import { format } from "date-fns";

import {
  CONSULTATION_REVIEW_IMAGE,
  EXPERT,
} from "@/mocks/consultation-booking";
import { SERVICE_CHARGE } from "@/modules/consultationBooking/constants";
import {
  ConsultationOrderSummary,
  ConsultationPaymentMethodToggle,
  ConsultationReviewBookingCard,
  type ConsultationPaymentMethod,
} from "@/modules/consultationBooking/components/consultation-booking";
import { CONSULTATION_SCREEN_PHASES } from "@/modules/consultationBooking/StepMeta";
import type { ConsultationTypeOption } from "@/modules/consultationBooking/types";

import { Icon } from "@/icons/Icon";
import { Button, Input, Typography } from "@/components/ui";

export interface ReviewAndPayProps {
  consultation: ConsultationTypeOption;
  selectedDate: Date | undefined;
  selectedSlot: string | null;
  paymentMethod: ConsultationPaymentMethod;
  onPaymentMethodChange: (m: ConsultationPaymentMethod) => void;
  onConfirmPay: () => void;
  onBack: () => void;
}

function ReviewAndPay({
  consultation,
  selectedDate,
  selectedSlot,
  paymentMethod,
  onPaymentMethodChange,
  onConfirmPay,
  onBack,
}: ReviewAndPayProps) {
  const dateTimeLabel =
    selectedDate && selectedSlot
      ? `${format(selectedDate, "MMM d, yyyy")} · ${selectedSlot}`
      : "—";

  const subtotal = consultation.priceValue;
  const total = subtotal + SERVICE_CHARGE;

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <Typography
          variant="headline2"
          color="default"
          className="text-foreground"
          as="h1"
        >
          {CONSULTATION_SCREEN_PHASES[2]}
        </Typography>
        <Typography
          variant="body"
          color="muted"
          className="max-w-2xl text-muted-foreground"
          as="p"
        >
          Review your booking and complete payment to confirm your slot.
        </Typography>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:items-start">
        <div className="flex flex-col gap-8">
          <ConsultationReviewBookingCard
            imageSrc={CONSULTATION_REVIEW_IMAGE}
            imageAlt="Consultation preview"
            dateTimeLabel={dateTimeLabel}
            expertName={`Dr. ${EXPERT.name}`}
            expertSubtitle={`${EXPERT.title} · ${consultation.durationLabel}`}
            rating={4.9}
            reviewCountLabel="125 reviews"
          />

          <ConsultationPaymentMethodToggle
            value={paymentMethod}
            onValueChange={onPaymentMethodChange}
          />

          {paymentMethod === "card" ? (
            <div className="flex flex-col gap-4">
              <Input
                label="Card number"
                placeholder="4242 4242 4242 4242"
                inputSize="md"
                name="card"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="MM / YY"
                  placeholder="08 / 27"
                  inputSize="md"
                  name="exp"
                />
                <Input
                  label="CVC"
                  placeholder="123"
                  inputSize="md"
                  name="cvc"
                />
              </div>
            </div>
          ) : (
            <Typography variant="bodySmall" color="muted" as="p">
              You will be redirected to your wallet provider to authorize this
              payment on the next step.
            </Typography>
          )}

          <Button
            type="button"
            variant="outline"
            size="md"
            className="w-fit"
            onClick={onBack}
          >
            Back
          </Button>
        </div>

        <div className="flex flex-col gap-6">
          <ConsultationOrderSummary
            lines={[
              {
                label: "Consultation fee",
                amountLabel: `$${subtotal.toFixed(2)}`,
              },
              {
                label: "Service charge",
                amountLabel: `$${SERVICE_CHARGE.toFixed(2)}`,
              },
            ]}
            totalLabel="Total"
            totalAmountLabel={`$${total.toFixed(2)}`}
          />

          <Button
            type="button"
            variant="primary"
            size="md"
            fullWidth
            onClick={onConfirmPay}
            leftIcon={
              <Icon
                icon={Lock}
                size="sm"
                color="inherit"
                className="text-white"
              />
            }
          >
            Confirm & pay
          </Button>

          <Typography
            variant="caption"
            color="muted"
            className="text-center text-muted-foreground"
            as="p"
          >
            By confirming, you agree to our cancellation policy. Service charges
            are non-refundable.
          </Typography>
        </div>
      </div>
    </div>
  );
}

ReviewAndPay.displayName = "ReviewAndPay";

export { ReviewAndPay };

"use client";

import * as React from "react";

import { Lock } from "@/icons/phosphor";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { format } from "date-fns";
import { fn } from "storybook/test";

import {
  CONSULTATION_REVIEW_IMAGE,
  EXPERT,
} from "@/mocks/consultation-booking";
import {
  CONSULTATION_TYPE_OPTIONS,
  SERVICE_CHARGE,
} from "@/modules/consultationBooking/constants";
import type { ConsultationPaymentMethod } from "@/modules/consultationBooking/components/consultation-booking";
import { ConsultationBookingStepHeader } from "@/modules/consultationBooking/components/consultation-booking/common/consultation-booking-step-header/ConsultationBookingStepHeader";
import { ConsultationOrderSummary } from "@/modules/consultationBooking/components/consultation-booking/payment-and-confirmation/consultation-order-summary/ConsultationOrderSummary";
import { ConsultationPaymentMethodToggle } from "@/modules/consultationBooking/components/consultation-booking/payment-and-confirmation/consultation-payment-method-toggle/ConsultationPaymentMethodToggle";
import { ConsultationReviewBookingCard } from "@/modules/consultationBooking/components/consultation-booking/payment-and-confirmation/consultation-review-booking-card/ConsultationReviewBookingCard";
import { CONSULTATION_SCREEN_PHASES } from "@/modules/consultationBooking/StepMeta";

import { Icon } from "@/icons/Icon";
import { Button, Input, Typography } from "@/components/ui";

const meta = {
  title: "Shared/ConsultationBooking/Payment & Confirmation",
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Figma **Payment & Confirmation**: step header, headline, review card, payment method, fields, order summary, CTA.
 */
export const AllComponents: Story = {
  render: function PaymentAndConfirmationScreen() {
    const consultation = CONSULTATION_TYPE_OPTIONS[1];
    const selectedDate = new Date(2023, 9, 24);
    const selectedSlot = "10:00 AM";
    const dateTimeLabel = `${format(selectedDate, "MMM d, yyyy")} · ${selectedSlot}`;
    const [paymentMethod, setPaymentMethod] =
      React.useState<ConsultationPaymentMethod>("card");

    const subtotal = consultation.priceValue;
    const total = subtotal + SERVICE_CHARGE;

    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-10 md:px-10">
          <ConsultationBookingStepHeader
            currentStep={3}
            totalSteps={3}
            phaseLabel={CONSULTATION_SCREEN_PHASES[2]}
          />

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
                onValueChange={setPaymentMethod}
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
                  You will be redirected to your wallet provider to authorize
                  this payment on the next step.
                </Typography>
              )}

              <Button
                type="button"
                variant="outline"
                size="md"
                className="w-fit"
                onClick={fn()}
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
                onClick={fn()}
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
                By confirming, you agree to our cancellation policy. Service
                charges are non-refundable.
              </Typography>
            </div>
          </div>
        </div>
      </div>
    );
  },
};

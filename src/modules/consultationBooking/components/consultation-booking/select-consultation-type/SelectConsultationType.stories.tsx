"use client";

import * as React from "react";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import {
  CONSULTATION_TYPE_ICONS,
  CONSULTATION_TYPE_OPTIONS,
} from "@/modules/consultationBooking/constants";
import { ConsultationBookingStepHeader } from "@/modules/consultationBooking/components/consultation-booking/common/consultation-booking-step-header/ConsultationBookingStepHeader";
import { ConsultationBookingSecureNote } from "@/modules/consultationBooking/components/consultation-booking/select-consultation-type/consultation-booking-secure-note/ConsultationBookingSecureNote";
import { ConsultationTypeOptionCard } from "@/modules/consultationBooking/components/consultation-booking/select-consultation-type/consultation-type-option-card/ConsultationTypeOptionCard";
import { CONSULTATION_SCREEN_PHASES } from "@/modules/consultationBooking/StepMeta";
import type { ConsultationTypeOption } from "@/modules/consultationBooking/types";

import { Button, Typography } from "@/components/ui";

const meta = {
  title: "Shared/ConsultationBooking/Select Consultation Type",
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Figma **Select Consultation Type**: step header, headline, type cards, secure note, actions.
 */
export const AllComponents: Story = {
  render: function SelectConsultationTypeScreen() {
    const options = CONSULTATION_TYPE_OPTIONS as ConsultationTypeOption[];
    const [selectedId, setSelectedId] = React.useState(options[0].id);

    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-10 md:px-10">
          <ConsultationBookingStepHeader
            currentStep={1}
            totalSteps={3}
            phaseLabel={CONSULTATION_SCREEN_PHASES[0]}
          />

          <div className="flex flex-col gap-3">
            <Typography
              variant="headline2"
              color="default"
              className="text-foreground"
              as="h1"
            >
              {CONSULTATION_SCREEN_PHASES[0]}
            </Typography>
            <Typography
              variant="body"
              color="muted"
              className="max-w-2xl text-muted-foreground"
              as="p"
            >
              Choose how you would like to meet your designer. You can change
              this before you confirm.
            </Typography>
          </div>

          <div
            className="flex flex-col gap-4"
            role="radiogroup"
            aria-label="Consultation type"
          >
            {options.map((opt) => (
              <ConsultationTypeOptionCard
                key={opt.id}
                id={opt.id}
                title={opt.title}
                description={opt.description}
                priceLabel={opt.priceLabel}
                durationLabel={opt.durationLabel}
                icon={
                  CONSULTATION_TYPE_ICONS[
                    opt.id as keyof typeof CONSULTATION_TYPE_ICONS
                  ]
                }
                selected={selectedId === opt.id}
                onSelect={setSelectedId}
              />
            ))}
          </div>

          <div className="flex flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <ConsultationBookingSecureNote />
            <div className="flex flex-wrap items-center justify-end gap-3">
              <Button type="button" variant="outline" size="md" onClick={fn()}>
                Cancel
              </Button>
              <Button type="button" variant="primary" size="md" onClick={fn()}>
                Next step
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  },
};

"use client";

import * as React from "react";

import { ArrowRight, Globe, MapPin, Timer } from "@/icons/phosphor";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { format } from "date-fns";
import { fn } from "storybook/test";

import { EXPERT } from "@/mocks/consultation-booking";
import {
  CONSULTATION_TYPE_OPTIONS,
  DEFAULT_TIME_SLOTS,
} from "@/modules/consultationBooking/constants";
import { ConsultationBookingCalendar } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-booking-calendar/ConsultationBookingCalendar";
import { ConsultationExpertPreview } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-expert-preview/ConsultationExpertPreview";
import { ConsultationInfoStrip } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-info-strip/ConsultationInfoStrip";
import { ConsultationScheduleSummaryCard } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-schedule-summary-card/ConsultationScheduleSummaryCard";
import { ConsultationTimeSlotGrid } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-time-slot-grid/ConsultationTimeSlotGrid";
import { ConsultationBookingStepHeader } from "@/modules/consultationBooking/components/consultation-booking/common/consultation-booking-step-header/ConsultationBookingStepHeader";
import { CONSULTATION_SCREEN_PHASES } from "@/modules/consultationBooking/StepMeta";

import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

const meta = {
  title: "Shared/ConsultationBooking/Choose Date & Time",
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function buildDisabledDates(month: Date): Date[] {
  const y = month.getFullYear();
  const m = month.getMonth();
  return [new Date(y, m, 8), new Date(y, m, 9), new Date(y, m, 22)];
}

/**
 * Figma **Choose Date & Time**: step header, hero + expert, calendar, slots, info strip, summary, actions.
 */
export const AllComponents: Story = {
  render: function ChooseDateAndTimeScreen() {
    const consultation = CONSULTATION_TYPE_OPTIONS[1];
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
      new Date(2023, 9, 5),
    );
    const [selectedSlot, setSelectedSlot] = React.useState<string | null>(
      "11:00 AM",
    );
    const [month, setMonth] = React.useState(() => selectedDate ?? new Date());

    React.useEffect(() => {
      if (selectedDate) setMonth(selectedDate);
    }, [selectedDate]);

    const disabledDates = React.useMemo(
      () => buildDisabledDates(month),
      [month],
    );
    const dayLabel = selectedDate
      ? format(selectedDate, "EEEE, MMM d, yyyy")
      : "Pick a date to see times";

    const infoItems = [
      {
        icon: Globe,
        title: "Timezone",
        description: "Times are shown in your local timezone.",
      },
      {
        icon: MapPin,
        title: "Location",
        description: "Video link or address is sent after you confirm.",
      },
      {
        icon: Timer,
        title: "Cancellation",
        description: "Reschedule or cancel up to 24 hours before at no charge.",
      },
    ];

    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-10 md:px-10">
          <ConsultationBookingStepHeader
            currentStep={2}
            totalSteps={3}
            phaseLabel={CONSULTATION_SCREEN_PHASES[1]}
          />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex max-w-xl flex-col gap-3">
              <Typography
                variant="headline2"
                color="default"
                className="text-foreground"
                as="h1"
              >
                {CONSULTATION_SCREEN_PHASES[1]}
              </Typography>
              <Typography
                variant="body"
                color="muted"
                className="text-muted-foreground"
                as="p"
              >
                Pick a day and time that works for you. Popular slots fill
                quickly.
              </Typography>
            </div>
            <ConsultationExpertPreview
              name={EXPERT.name}
              title={EXPERT.title}
              imageSrc={EXPERT.imageSrc}
              imageAlt={EXPERT.name}
              className="lg:max-w-64"
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:items-start">
            <ConsultationBookingCalendar
              selected={selectedDate}
              onSelect={setSelectedDate}
              month={month}
              onMonthChange={setMonth}
              disabledDates={disabledDates}
            />
            <ConsultationTimeSlotGrid
              dayLabel={dayLabel}
              slots={DEFAULT_TIME_SLOTS}
              value={selectedSlot}
              onValueChange={setSelectedSlot}
            />
          </div>

          <div className="border-t border-border pt-8">
            <ConsultationInfoStrip items={infoItems} />
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <ConsultationScheduleSummaryCard
              serviceName={consultation.title}
              durationLabel={consultation.durationLabel}
              priceLabel={`$${consultation.priceValue.toFixed(2)}`}
              onPayLaterClick={fn()}
              className="w-full lg:max-w-md"
            />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button type="button" variant="outline" size="md" onClick={fn()}>
                Back
              </Button>
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={fn()}
                disabled={!selectedDate || !selectedSlot}
                rightIcon={
                  <Icon
                    icon={ArrowRight}
                    size="sm"
                    color="inherit"
                    className="text-white"
                  />
                }
              >
                Confirm booking
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  },
};

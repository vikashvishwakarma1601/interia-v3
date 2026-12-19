"use client";

import * as React from "react";

import { ArrowRight, Globe, MapPin, Timer } from "@/icons/phosphor";
import { format } from "date-fns";

import { EXPERT } from "@/mocks/consultation-booking";
import { DEFAULT_TIME_SLOTS } from "@/modules/consultationBooking/constants";
import {
  ConsultationBookingCalendar,
  ConsultationExpertPreview,
  ConsultationInfoStrip,
  ConsultationScheduleSummaryCard,
  ConsultationTimeSlotGrid,
} from "@/modules/consultationBooking/components/consultation-booking";
import { CONSULTATION_SCREEN_PHASES } from "@/modules/consultationBooking/StepMeta";
import type { ConsultationTypeOption } from "@/modules/consultationBooking/types";

import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

export interface ScheduleProps {
  consultation: ConsultationTypeOption;
  selectedDate: Date | undefined;
  onDateChange: (d: Date | undefined) => void;
  selectedSlot: string | null;
  onSlotChange: (slot: string) => void;
  onConfirm: () => void;
  onBack: () => void;
}

function buildDisabledDates(month: Date): Date[] {
  const y = month.getFullYear();
  const m = month.getMonth();
  return [new Date(y, m, 8), new Date(y, m, 9), new Date(y, m, 22)];
}

function Schedule({
  consultation,
  selectedDate,
  onDateChange,
  selectedSlot,
  onSlotChange,
  onConfirm,
  onBack,
}: ScheduleProps) {
  const [month, setMonth] = React.useState(() => selectedDate ?? new Date());

  React.useEffect(() => {
    if (selectedDate) {
      setMonth(selectedDate);
    }
  }, [selectedDate]);

  const disabledDates = React.useMemo(() => buildDisabledDates(month), [month]);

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
    <div className="flex flex-col gap-10">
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
            Pick a day and time that works for you. Popular slots fill quickly.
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
          onSelect={onDateChange}
          month={month}
          onMonthChange={setMonth}
          disabledDates={disabledDates}
        />
        <ConsultationTimeSlotGrid
          dayLabel={dayLabel}
          slots={DEFAULT_TIME_SLOTS}
          value={selectedSlot}
          onValueChange={onSlotChange}
        />
      </div>

      <div className="border-b border-border py-8">
        <ConsultationInfoStrip items={infoItems} />
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <ConsultationScheduleSummaryCard
          serviceName={consultation.title}
          durationLabel={consultation.durationLabel}
          priceLabel={`$${consultation.priceValue.toFixed(2)}`}
          onPayLaterClick={() => undefined}
          className="w-full lg:max-w-md"
        />
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Button type="button" variant="outline" size="md" onClick={onBack}>
            Back
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={onConfirm}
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
  );
}

Schedule.displayName = "Schedule";

export { Schedule };

"use client";

import * as React from "react";

import {
  CONSULTATION_TYPE_ICONS,
  CONSULTATION_TYPE_OPTIONS,
} from "@/modules/consultationBooking/constants";
import {
  ConsultationBookingSecureNote,
  ConsultationTypeOptionCard,
} from "@/modules/consultationBooking/components/consultation-booking";
import { CONSULTATION_SCREEN_PHASES } from "@/modules/consultationBooking/StepMeta";
import type { ConsultationTypeOption } from "@/modules/consultationBooking/types";

import { Button, Typography } from "@/components/ui";

export interface SelectTypeProps {
  selectedId: string;
  onSelect: (id: string) => void;
  onNext: () => void;
  onCancel: () => void;
}

function SelectType({
  selectedId,
  onSelect,
  onNext,
  onCancel,
}: SelectTypeProps) {
  const options = CONSULTATION_TYPE_OPTIONS as ConsultationTypeOption[];

  return (
    <div className="flex flex-col gap-10">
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
          Choose how you would like to meet your designer. You can change this
          before you confirm.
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
            onSelect={onSelect}
          />
        ))}
      </div>

      <div className="flex flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <ConsultationBookingSecureNote />
        <div className="flex flex-wrap items-center justify-end gap-3">
          <Button type="button" variant="outline" size="md" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="button" variant="primary" size="md" onClick={onNext}>
            Next step
          </Button>
        </div>
      </div>
    </div>
  );
}

SelectType.displayName = "SelectType";

export { SelectType };

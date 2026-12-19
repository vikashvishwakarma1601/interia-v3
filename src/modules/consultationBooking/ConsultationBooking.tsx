"use client";

import * as React from "react";

import {
  CONSULTATION_BOOKING_TOTAL_STEPS,
  CONSULTATION_TYPE_OPTIONS,
} from "@/modules/consultationBooking/constants";
import { ConsultationBookingStepHeader } from "@/modules/consultationBooking/components/consultation-booking";
import { getConsultationPhaseLabel } from "@/modules/consultationBooking/StepMeta";
import { ReviewAndPay } from "@/modules/consultationBooking/steps/ReviewAndPay";
import { Schedule } from "@/modules/consultationBooking/steps/Schedule";
import { SelectType } from "@/modules/consultationBooking/steps/SelectType";
import type { ConsultationPaymentMethod } from "@/modules/consultationBooking/types";

export default function ConsultationBooking() {
  const [step, setStep] = React.useState(1);
  const [selectedTypeId, setSelectedTypeId] = React.useState(
    CONSULTATION_TYPE_OPTIONS[0].id,
  );
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
    undefined,
  );
  const [selectedSlot, setSelectedSlot] = React.useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] =
    React.useState<ConsultationPaymentMethod>("card");

  const consultation = React.useMemo(
    () =>
      CONSULTATION_TYPE_OPTIONS.find((o) => o.id === selectedTypeId) ??
      CONSULTATION_TYPE_OPTIONS[0],
    [selectedTypeId],
  );

  const goNext = () =>
    setStep((s) => Math.min(s + 1, CONSULTATION_BOOKING_TOTAL_STEPS));
  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-10 md:px-10">
        <ConsultationBookingStepHeader
          currentStep={step}
          totalSteps={CONSULTATION_BOOKING_TOTAL_STEPS}
          phaseLabel={getConsultationPhaseLabel(step)}
        />

        {step === 1 ? (
          <SelectType
            selectedId={selectedTypeId}
            onSelect={setSelectedTypeId}
            onNext={goNext}
            onCancel={() => window.history.back()}
          />
        ) : null}

        {step === 2 ? (
          <Schedule
            consultation={consultation}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            selectedSlot={selectedSlot}
            onSlotChange={setSelectedSlot}
            onConfirm={goNext}
            onBack={goBack}
          />
        ) : null}

        {step === 3 ? (
          <ReviewAndPay
            consultation={consultation}
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
            paymentMethod={paymentMethod}
            onPaymentMethodChange={setPaymentMethod}
            onConfirmPay={() => undefined}
            onBack={goBack}
          />
        ) : null}
      </div>
    </div>
  );
}

ConsultationBooking.displayName = "ConsultationBooking";

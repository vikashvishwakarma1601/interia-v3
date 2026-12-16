import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ConsultationBookingStepHeader } from "@/modules/consultationBooking/components/consultation-booking/common/consultation-booking-step-header/ConsultationBookingStepHeader";

const meta = {
  title: "Shared/ConsultationBooking/Common/StepHeader",
  component: ConsultationBookingStepHeader,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    currentStep: 1,
    totalSteps: 3,
    phaseLabel: "Select Consultation Type",
  },
} satisfies Meta<typeof ConsultationBookingStepHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StepOne: Story = {};

export const StepTwo: Story = {
  args: {
    currentStep: 2,
    phaseLabel: "Choose Date & Time",
  },
};

export const StepThree: Story = {
  args: {
    currentStep: 3,
    phaseLabel: "Payment & Confirmation",
  },
};

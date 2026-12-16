import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ConsultationBookingSecureNote } from "@/modules/consultationBooking/components/consultation-booking/select-consultation-type/consultation-booking-secure-note/ConsultationBookingSecureNote";

const meta = {
  title: "Shared/ConsultationBooking/Select Consultation Type/SecureNote",
  component: ConsultationBookingSecureNote,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof ConsultationBookingSecureNote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

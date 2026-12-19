import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { CONSULTATION_REVIEW_IMAGE } from "@/mocks/consultation-booking";
import { ConsultationReviewBookingCard } from "@/modules/consultationBooking/components/consultation-booking/payment-and-confirmation/consultation-review-booking-card/ConsultationReviewBookingCard";

const meta = {
  title: "Shared/ConsultationBooking/Payment & Confirmation/ReviewBookingCard",
  component: ConsultationReviewBookingCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    imageSrc: CONSULTATION_REVIEW_IMAGE,
    imageAlt: "Living room interior",
    dateTimeLabel: "Oct 24, 2023 · 10:00 AM",
    expertName: "Dr. Sarah Jenkins",
    expertSubtitle: "Senior interior architect · 45 min consultation",
    rating: 4.9,
    reviewCountLabel: "125 reviews",
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-3xl bg-background p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConsultationReviewBookingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

import { Phone, VideoCamera } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import { ConsultationTypeOptionCard } from "@/modules/consultationBooking/components/consultation-booking/select-consultation-type/consultation-type-option-card/ConsultationTypeOptionCard";

const meta = {
  title: "Shared/ConsultationBooking/Select Consultation Type/TypeOptionCard",
  component: ConsultationTypeOptionCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    id: "phone",
    title: "Phone consultation",
    description: "Quick discovery and initial design brief",
    priceLabel: "$50",
    durationLabel: "30 minutes",
    icon: Phone,
    selected: true,
    onSelect: fn(),
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-3xl bg-background p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConsultationTypeOptionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Selected: Story = {};

export const Unselected: Story = {
  args: {
    selected: false,
    icon: VideoCamera,
    title: "Video consultation",
    description: "Face-to-face visual planning and mood boards",
    priceLabel: "$120",
    durationLabel: "45 minutes",
  },
};

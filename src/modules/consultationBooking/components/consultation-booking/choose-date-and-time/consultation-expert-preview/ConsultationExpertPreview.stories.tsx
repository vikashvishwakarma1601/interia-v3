import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ConsultationExpertPreview } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-expert-preview/ConsultationExpertPreview";

const meta = {
  title: "Shared/ConsultationBooking/Choose Date & Time/ExpertPreview",
  component: ConsultationExpertPreview,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    name: "Sarah Jenkins",
    title: "Senior interior architect",
    imageSrc:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop",
    imageAlt: "Sarah Jenkins",
  },
} satisfies Meta<typeof ConsultationExpertPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

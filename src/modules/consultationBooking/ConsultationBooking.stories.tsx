import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import ConsultationBooking from "@/modules/consultationBooking/ConsultationBooking";

const meta = {
  title:
    "Modules/ConsultationBooking/Full flow — Select Consultation Type → Choose Date & Time → Payment & Confirmation",
  component: ConsultationBooking,
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ConsultationBooking>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FullFlow: Story = {};

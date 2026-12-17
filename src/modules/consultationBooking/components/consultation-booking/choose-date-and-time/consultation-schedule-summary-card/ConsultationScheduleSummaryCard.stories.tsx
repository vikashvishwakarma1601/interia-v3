import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import { ConsultationScheduleSummaryCard } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-schedule-summary-card/ConsultationScheduleSummaryCard";

const meta = {
  title: "Shared/ConsultationBooking/Choose Date & Time/ScheduleSummaryCard",
  component: ConsultationScheduleSummaryCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    serviceName: "Video consultation",
    durationLabel: "45 minutes",
    priceLabel: "$120.00",
    onPayLaterClick: fn(),
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-md bg-background p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConsultationScheduleSummaryCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

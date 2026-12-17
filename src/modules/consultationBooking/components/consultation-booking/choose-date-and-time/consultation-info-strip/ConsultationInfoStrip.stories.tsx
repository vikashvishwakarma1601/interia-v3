import { Clock, Globe, ShieldCheck } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ConsultationInfoStrip } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-info-strip/ConsultationInfoStrip";

const meta = {
  title: "Shared/ConsultationBooking/Choose Date & Time/InfoStrip",
  component: ConsultationInfoStrip,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    items: [
      {
        icon: Globe,
        title: "Timezone",
        description:
          "Times shown in your local timezone (detected automatically).",
      },
      {
        icon: Clock,
        title: "Duration",
        description:
          "Consultations start on time. Join the call 2 minutes early.",
      },
      {
        icon: ShieldCheck,
        title: "Cancellation",
        description: "Reschedule or cancel up to 24 hours before at no charge.",
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="bg-background p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConsultationInfoStrip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

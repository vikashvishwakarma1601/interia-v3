import * as React from "react";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import { ConsultationTimeSlotGrid } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-time-slot-grid/ConsultationTimeSlotGrid";

const slots = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:30 PM"];

const meta = {
  title: "Shared/ConsultationBooking/Choose Date & Time/TimeSlotGrid",
  component: ConsultationTimeSlotGrid,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    dayLabel: "Thursday, Oct 5",
    slots,
    value: null,
    onValueChange: fn(),
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-sm bg-background p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConsultationTimeSlotGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

function StatefulSlots() {
  const [value, setValue] = React.useState<string | null>("11:00 AM");
  return (
    <ConsultationTimeSlotGrid
      dayLabel="Thursday, Oct 5"
      slots={slots}
      value={value}
      onValueChange={setValue}
    />
  );
}

export const Interactive: Story = {
  render: () => <StatefulSlots />,
};

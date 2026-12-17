import * as React from "react";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ConsultationBookingCalendar } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-booking-calendar/ConsultationBookingCalendar";

const meta = {
  title: "Shared/ConsultationBooking/Choose Date & Time/BookingCalendar",
  component: ConsultationBookingCalendar,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-xl bg-background p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConsultationBookingCalendar>;

export default meta;
type Story = StoryObj<typeof meta>;

function StatefulCalendar() {
  const [selected, setSelected] = React.useState<Date | undefined>(
    new Date(2023, 9, 5),
  );
  const [month, setMonth] = React.useState<Date>(new Date(2023, 9, 1));
  const disabled = [new Date(2023, 9, 12), new Date(2023, 9, 13)];

  return (
    <ConsultationBookingCalendar
      selected={selected}
      onSelect={setSelected}
      month={month}
      onMonthChange={setMonth}
      disabledDates={disabled}
    />
  );
}

export const Interactive: Story = {
  render: () => <StatefulCalendar />,
};

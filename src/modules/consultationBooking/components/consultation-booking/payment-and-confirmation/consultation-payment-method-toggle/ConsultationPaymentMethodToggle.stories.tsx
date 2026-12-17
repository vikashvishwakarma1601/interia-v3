import * as React from "react";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import {
  ConsultationPaymentMethodToggle,
  type ConsultationPaymentMethod,
} from "@/modules/consultationBooking/components/consultation-booking/payment-and-confirmation/consultation-payment-method-toggle/ConsultationPaymentMethodToggle";

const meta = {
  title:
    "Shared/ConsultationBooking/Payment & Confirmation/PaymentMethodToggle",
  component: ConsultationPaymentMethodToggle,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    value: "card",
    onValueChange: fn(),
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-2xl bg-background p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConsultationPaymentMethodToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

function Stateful() {
  const [value, setValue] = React.useState<ConsultationPaymentMethod>("card");
  return (
    <ConsultationPaymentMethodToggle value={value} onValueChange={setValue} />
  );
}

export const Interactive: Story = {
  render: () => <Stateful />,
};

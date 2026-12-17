import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ConsultationOrderSummary } from "@/modules/consultationBooking/components/consultation-booking/payment-and-confirmation/consultation-order-summary/ConsultationOrderSummary";

const meta = {
  title: "Shared/ConsultationBooking/Payment & Confirmation/OrderSummary",
  component: ConsultationOrderSummary,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    lines: [
      { label: "Consultation fee", amountLabel: "$120.00" },
      { label: "Service charge", amountLabel: "$10.00" },
    ],
    totalLabel: "Total",
    totalAmountLabel: "$130.00",
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-sm bg-background p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConsultationOrderSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

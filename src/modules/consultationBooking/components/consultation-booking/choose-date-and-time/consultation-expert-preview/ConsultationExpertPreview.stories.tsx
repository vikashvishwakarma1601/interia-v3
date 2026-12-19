import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { EXPERT } from "@/mocks/consultation-booking";
import { ConsultationExpertPreview } from "@/modules/consultationBooking/components/consultation-booking/choose-date-and-time/consultation-expert-preview/ConsultationExpertPreview";

const meta = {
  title: "Shared/ConsultationBooking/Choose Date & Time/ExpertPreview",
  component: ConsultationExpertPreview,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    name: EXPERT.name,
    title: EXPERT.title,
    imageSrc: EXPERT.imageSrc,
    imageAlt: EXPERT.name,
  },
} satisfies Meta<typeof ConsultationExpertPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

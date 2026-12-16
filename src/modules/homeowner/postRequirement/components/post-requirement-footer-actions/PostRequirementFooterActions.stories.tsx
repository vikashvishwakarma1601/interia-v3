import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PostRequirementFooterActions } from "@/modules/homeowner/postRequirement/components/post-requirement-footer-actions/PostRequirementFooterActions";

const meta = {
  title: "Shared/PostRequirementFooterActions",
  component: PostRequirementFooterActions,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    primaryLabel: "Continue",
    onPrimary: () => undefined,
    onDraft: () => undefined,
  },
} satisfies Meta<typeof PostRequirementFooterActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstStep: Story = {
  args: {
    showBack: false,
  },
};

export const WithBack: Story = {
  args: {
    showBack: true,
    onBack: () => undefined,
    primaryLabel: "Continue",
  },
};

export const Submit: Story = {
  args: {
    showBack: true,
    primaryLabel: "Submit requirement",
  },
};

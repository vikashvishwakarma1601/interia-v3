import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PostRequirementScreenHeader } from "@/modules/homeowner/postRequirement/components/post-requirement-screen-header/PostRequirementScreenHeader";

const meta = {
  title: "Shared/PostRequirementScreenHeader",
  component: PostRequirementScreenHeader,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    eyebrow: "New Project Journey",
    title: "Post a Requirement",
  },
} satisfies Meta<typeof PostRequirementScreenHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

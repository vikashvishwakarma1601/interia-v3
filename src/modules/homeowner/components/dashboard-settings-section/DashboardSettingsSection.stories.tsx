import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { DashboardSettingsSection } from "@/modules/homeowner/components/dashboard-settings-section/DashboardSettingsSection";

const meta = {
  title: "Shared/DashboardSettingsSection",
  component: DashboardSettingsSection,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    title: "Personal Info",
    description:
      "Update your contact details and location to receive accurate project matches.",
    children: (
      <div className="rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground shadow-sm">
        Form fields go here.
      </div>
    ),
  },
} satisfies Meta<typeof DashboardSettingsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongDescription: Story = {
  args: {
    description:
      "This is a longer description that may wrap across multiple lines on smaller viewports.",
  },
};

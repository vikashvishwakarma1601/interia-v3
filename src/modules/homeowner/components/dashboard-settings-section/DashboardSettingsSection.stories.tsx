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
      <div className="rounded-lg border border-slate-100 bg-white p-6 text-sm text-slate-600 shadow-sm">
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

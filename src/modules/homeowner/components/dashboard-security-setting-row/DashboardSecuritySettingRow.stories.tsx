import { Lock } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { DashboardSecuritySettingRow } from "@/modules/homeowner/components/dashboard-security-setting-row/DashboardSecuritySettingRow";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

const meta = {
  title: "Shared/DashboardSecuritySettingRow",
  component: DashboardSecuritySettingRow,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    icon: (
      <Icon icon={Lock} size="md" color="inherit" className="text-primary-foreground" />
    ),
    title: "Password",
    subtitle: "Last changed 4 months ago",
    action: (
      <button type="button" className="text-primary">
        <Typography
          variant="overline"
          color="primary"
          className="tracking-widest"
          as="span"
        >
          Update
        </Typography>
      </button>
    ),
  },
} satisfies Meta<typeof DashboardSecuritySettingRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

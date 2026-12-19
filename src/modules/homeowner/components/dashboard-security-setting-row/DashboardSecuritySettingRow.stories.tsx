import { Lock } from "@/icons/phosphor";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { DashboardSecuritySettingRow } from "@/modules/homeowner/components/dashboard-security-setting-row/DashboardSecuritySettingRow";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

const meta = {
  title: "Shared/DashboardSecuritySettingRow",
  component: DashboardSecuritySettingRow,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    icon: (
      <Icon
        icon={Lock}
        size="md"
        color="inherit"
        className="text-primary-foreground"
      />
    ),
    title: "Password",
    subtitle: "Last changed 4 months ago",
    action: (
      <Button variant="plain" type="button" className="text-primary">
        <Typography
          variant="overline"
          color="primary"
          className="tracking-widest"
          as="span"
        >
          Update
        </Typography>
      </Button>
    ),
  },
} satisfies Meta<typeof DashboardSecuritySettingRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

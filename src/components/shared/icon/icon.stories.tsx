import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";

import { Icon } from "@/components/shared/icon/icon";
import {
  SettingsIcon,
  NotificationsIcon,
  WarningIcon,
  LikeIcon,
  SearchIcon,
  ProfileIcon,
  DashboardIcon,
  ChatIcon,
} from "@/components/shared/icons";

const meta = {
  title: "Shared/Icon",
  component: Icon,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    icon: SettingsIcon,
    iconVariant: "custom",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
    color: {
      control: "select",
      options: [
        "default",
        "muted",
        "primary",
        "destructive",
        "success",
        "warning",
        "inherit",
      ],
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/*  Size stories                                                      */
/* ------------------------------------------------------------------ */

export const ExtraSmall: Story = {
  args: { icon: SettingsIcon, size: "xs" },
};

export const Small: Story = {
  args: { icon: SettingsIcon, size: "sm" },
};

export const Medium: Story = {
  args: { icon: SettingsIcon, size: "md" },
};

export const Large: Story = {
  args: { icon: SettingsIcon, size: "lg" },
};

export const ExtraLarge: Story = {
  args: { icon: SettingsIcon, size: "xl" },
};

/* ------------------------------------------------------------------ */
/*  Color stories                                                     */
/* ------------------------------------------------------------------ */

export const DefaultColor: Story = {
  args: { icon: ProfileIcon, color: "default" },
};

export const Muted: Story = {
  args: { icon: ProfileIcon, color: "muted" },
};

export const Primary: Story = {
  args: { icon: LikeIcon, color: "primary" },
};

export const Destructive: Story = {
  args: { icon: WarningIcon, color: "destructive" },
};

export const Success: Story = {
  args: { icon: NotificationsIcon, color: "success" },
};

export const WarningColor: Story = {
  args: { icon: WarningIcon, color: "warning" },
};

/* ------------------------------------------------------------------ */
/*  Showcases                                                         */
/* ------------------------------------------------------------------ */

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Icon icon={SettingsIcon} iconVariant="custom" size="xs" />
      <Icon icon={SettingsIcon} iconVariant="custom" size="sm" />
      <Icon icon={SettingsIcon} iconVariant="custom" size="md" />
      <Icon icon={SettingsIcon} iconVariant="custom" size="lg" />
      <Icon icon={SettingsIcon} iconVariant="custom" size="xl" />
    </div>
  ),
};

export const AllColors: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Icon
        icon={NotificationsIcon}
        iconVariant="custom"
        size="lg"
        color="default"
      />
      <Icon
        icon={NotificationsIcon}
        iconVariant="custom"
        size="lg"
        color="muted"
      />
      <Icon
        icon={NotificationsIcon}
        iconVariant="custom"
        size="lg"
        color="primary"
      />
      <Icon
        icon={NotificationsIcon}
        iconVariant="custom"
        size="lg"
        color="success"
      />
      <Icon
        icon={NotificationsIcon}
        iconVariant="custom"
        size="lg"
        color="warning"
      />
      <Icon
        icon={NotificationsIcon}
        iconVariant="custom"
        size="lg"
        color="destructive"
      />
    </div>
  ),
};

export const CommonIcons: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Icon
        icon={DashboardIcon}
        iconVariant="custom"
        size="lg"
        color="default"
      />
      <Icon icon={SearchIcon} iconVariant="custom" size="lg" color="muted" />
      <Icon
        icon={NotificationsIcon}
        iconVariant="custom"
        size="lg"
        color="primary"
      />
      <Icon icon={ChatIcon} iconVariant="custom" size="lg" color="success" />
      <Icon
        icon={LikeIcon}
        iconVariant="custom"
        size="lg"
        color="destructive"
      />
      <Icon icon={SettingsIcon} iconVariant="custom" size="lg" color="muted" />
    </div>
  ),
};

/* ------------------------------------------------------------------ */
/*  Interaction tests                                                 */
/* ------------------------------------------------------------------ */

export const AccessibilityDecorativeTest: Story = {
  args: { icon: SettingsIcon, size: "md" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvas.getByRole("img", { hidden: true });

    await expect(svg).toHaveAttribute("aria-hidden", "true");
  },
};

export const AccessibilityLabelledTest: Story = {
  args: {
    icon: WarningIcon,
    size: "md",
    color: "destructive",
    "aria-label": "Warning icon",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvas.getByLabelText("Warning icon");

    await expect(svg).toBeInTheDocument();
  },
};

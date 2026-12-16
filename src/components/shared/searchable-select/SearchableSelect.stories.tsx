import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import { SearchableSelect } from "@/components/shared/searchable-select/SearchableSelect";

const projectOptions = [
  { value: "terracotta-q3", label: "Terracotta Q3 Strategy" },
  { value: "editorial-refresh", label: "Editorial Refresh 2024" },
  { value: "global-asset-lib", label: "Global Asset Library" },
  { value: "brand-evolution", label: "Brand Evolution Project" },
  { value: "content-hub", label: "Content Hub Redesign" },
  { value: "design-system", label: "Design System v2" },
];

const meta = {
  title: "Shared/SearchableSelect",
  component: SearchableSelect,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    options: projectOptions,
    onValueChange: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320, paddingBottom: 280 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchableSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/*  Basic stories                                                      */
/* ------------------------------------------------------------------ */

export const Default: Story = {
  args: {
    placeholder: "Select Project...",
    searchPlaceholder: "Search projects...",
  },
};

export const WithLabel: Story = {
  args: {
    label: "Searchable Select",
    placeholder: "Select Project...",
    searchPlaceholder: "Search projects...",
  },
};

export const WithSelectedValue: Story = {
  args: {
    label: "Project",
    defaultValue: "editorial-refresh",
    searchPlaceholder: "Search projects...",
  },
};

export const Disabled: Story = {
  args: {
    label: "Project",
    placeholder: "Select Project...",
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    label: "Project",
    placeholder: "Search and select a project...",
    searchPlaceholder: "Type to search...",
    fullWidth: true,
  },
  decorators: [
    (Story) => (
      <div style={{ width: 480, paddingBottom: 280 }}>
        <Story />
      </div>
    ),
  ],
};

/* ------------------------------------------------------------------ */
/*  Edge cases                                                         */
/* ------------------------------------------------------------------ */

export const FewOptions: Story = {
  args: {
    label: "Category",
    placeholder: "Select category...",
    searchPlaceholder: "Search categories...",
    options: [
      { value: "design", label: "Design" },
      { value: "development", label: "Development" },
    ],
  },
};

export const ManyOptions: Story = {
  args: {
    label: "Team Member",
    placeholder: "Select team member...",
    searchPlaceholder: "Search by name...",
    options: Array.from({ length: 20 }, (_, i) => ({
      value: `member-${i + 1}`,
      label: `Team Member ${i + 1}`,
    })),
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import { MultiSelect } from "@/components/shared/multi-select/MultiSelect";

const tagOptions = [
  { value: "typography", label: "Typography" },
  { value: "brand-guidelines", label: "Brand Guidelines" },
  { value: "editorial", label: "Editorial" },
  { value: "layout", label: "Layout Systems" },
  { value: "color-theory", label: "Color Theory" },
  { value: "motion-design", label: "Motion Design" },
  { value: "accessibility", label: "Accessibility" },
  { value: "iconography", label: "Iconography" },
];

const meta = {
  title: "Shared/MultiSelect",
  component: MultiSelect,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    options: tagOptions,
    onValueChange: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ width: 480, paddingBottom: 240 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/*  Basic stories                                                      */
/* ------------------------------------------------------------------ */

export const Default: Story = {
  args: {
    placeholder: "Add tags…",
  },
};

export const WithLabel: Story = {
  args: {
    label: "Tag-based Selection",
    placeholder: "Add tags…",
  },
};

export const WithSelectedTags: Story = {
  args: {
    label: "Tag-based Selection",
    defaultValue: ["typography", "brand-guidelines", "editorial"],
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    defaultValue: ["typography", "editorial"],
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    label: "Tags",
    placeholder: "Add tags…",
    fullWidth: true,
  },
  decorators: [
    (Story) => (
      <div style={{ width: 640, paddingBottom: 240 }}>
        <Story />
      </div>
    ),
  ],
};

/* ------------------------------------------------------------------ */
/*  Showcase                                                           */
/* ------------------------------------------------------------------ */

export const Showcase: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="mb-2 text-lg font-bold text-foreground">
          Multi-select Interface
        </h3>
        <p className="mb-4 text-sm text-muted-foreground">
          Tag-based selection with removable pills.
        </p>
      </div>

      <MultiSelect
        label="Tag-based Selection"
        options={tagOptions}
        defaultValue={["typography", "brand-guidelines", "editorial"]}
      />

      <MultiSelect
        label="Empty state"
        options={tagOptions}
        placeholder="Start typing to add tags…"
      />
    </div>
  ),
  decorators: [
    (Story) => (
      <div style={{ width: 560, paddingBottom: 240 }}>
        <Story />
      </div>
    ),
  ],
};

import { Users, PuzzlePiece } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";

import { DropdownMenu } from "@/components/shared/dropdown-menu/DropdownMenu";

const groupedOptions = [
  {
    label: "Workspace Areas",
    items: [
      { value: "main-gallery", label: "Main Gallery" },
      { value: "private-archive", label: "Private Archive" },
    ],
  },
  {
    label: "Collaborators",
    items: [
      {
        value: "shared-with-me",
        label: "Shared with Me",
        icon: <Users weight="duotone" />,
      },
      {
        value: "project-teams",
        label: "Project Teams",
        icon: <PuzzlePiece weight="duotone" />,
      },
    ],
  },
];

const meta = {
  title: "Shared/DropdownMenu",
  component: DropdownMenu,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    groups: groupedOptions,
    onValueChange: fn(),
  },
  decorators: [
    (Story) => (
      <div
        style={{ width: 320 }}
        className="rounded-xl border border-[#f1f5f9] bg-white p-6 shadow-sm"
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/*  Basic stories                                                      */
/* ------------------------------------------------------------------ */

export const Default: Story = {};

export const WithSelectedItem: Story = {
  args: {
    value: "private-archive",
  },
};

export const WithCustomIcons: Story = {
  args: {
    groups: [
      {
        label: "Workspace Areas",
        items: [
          { value: "main-gallery", label: "Main Gallery" },
          { value: "private-archive", label: "Private Archive" },
        ],
      },
      {
        label: "Collaborators",
        items: [
          {
            value: "shared-with-me",
            label: "Shared with Me",
            icon: <Users weight="duotone" />,
          },
          {
            value: "project-teams",
            label: "Project Teams",
            icon: <PuzzlePiece weight="duotone" />,
          },
        ],
      },
    ],
    value: "private-archive",
  },
};

/* ------------------------------------------------------------------ */
/*  Showcase: Grouped Categories (matching Figma)                      */
/* ------------------------------------------------------------------ */

export const Showcase: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <h3 className="text-lg font-bold text-[#221510]">Grouped Categories</h3>
      <DropdownMenu groups={groupedOptions} value="private-archive" />
    </div>
  ),
};

/* ------------------------------------------------------------------ */
/*  Many groups                                                        */
/* ------------------------------------------------------------------ */

export const ManyGroups: Story = {
  args: {
    groups: [
      {
        label: "Design",
        items: [
          { value: "ui-design", label: "UI Design" },
          { value: "ux-research", label: "UX Research" },
          { value: "visual-design", label: "Visual Design" },
        ],
      },
      {
        label: "Development",
        items: [
          { value: "frontend", label: "Frontend" },
          { value: "backend", label: "Backend" },
          { value: "devops", label: "DevOps" },
        ],
      },
      {
        label: "Management",
        items: [
          { value: "project-mgmt", label: "Project Management" },
          { value: "product", label: "Product" },
        ],
      },
    ],
    value: "frontend",
  },
};

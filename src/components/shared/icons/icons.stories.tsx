import React from "react";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  type IconProps,
  navigationIcons,
  actionIcons,
  interiorDesignIcons,
  consultationIcons,
  financialIcons,
  statusIcons,
  allIcons,
} from "@/components/shared/icons/icons";

/* ------------------------------------------------------------------ */
/*  Helper: Icon grid renderer                                        */
/* ------------------------------------------------------------------ */

function IconGrid({
  icons,
  size = 24,
}: {
  icons: ReadonlyArray<{
    name: string;
    icon: React.ForwardRefExoticComponent<IconProps>;
  }>;
  size?: number;
}) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(138px,1fr))] gap-4">
      {icons.map(({ name, icon: IconComponent }) => (
        <div
          key={name}
          className="flex flex-col items-center justify-center gap-3 rounded-lg border border-border bg-card p-4"
        >
          <IconComponent size={size} className="text-foreground" />
          <span className="text-center text-xs font-medium text-muted-foreground">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Meta                                                              */
/* ------------------------------------------------------------------ */

const meta = {
  title: "Shared/Icons",
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/*  All icons                                                         */
/* ------------------------------------------------------------------ */

export const AllIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      <div>
        <h2 className="mb-1 text-2xl font-bold text-foreground">
          Iconography System
        </h2>
        <p className="mb-6 max-w-2xl text-base text-muted-foreground">
          A precise, geometric icon set designed specifically for the
          DesignConnect ecosystem. Engineered on a 24px grid to ensure clarity
          and professional consistency across all touchpoints.
        </p>
      </div>

      <Section title="Navigation Icons" count={navigationIcons.length}>
        <IconGrid icons={navigationIcons} />
      </Section>

      <Section title="Action Icons" count={actionIcons.length}>
        <IconGrid icons={actionIcons} />
      </Section>

      <Section title="Interior Design Icons" count={interiorDesignIcons.length}>
        <IconGrid icons={interiorDesignIcons} />
      </Section>

      <Section
        title="Consultation & Marketplace"
        count={consultationIcons.length}
      >
        <IconGrid icons={consultationIcons} />
      </Section>

      <Section title="Financial & Communication" count={financialIcons.length}>
        <IconGrid icons={financialIcons} />
      </Section>

      <Section title="Status & Dashboard" count={statusIcons.length}>
        <IconGrid icons={statusIcons} />
      </Section>
    </div>
  ),
};

/* ------------------------------------------------------------------ */
/*  Category stories                                                  */
/* ------------------------------------------------------------------ */

export const Navigation: Story = {
  render: () => (
    <Section title="Navigation Icons" count={navigationIcons.length}>
      <IconGrid icons={navigationIcons} />
    </Section>
  ),
};

export const Action: Story = {
  render: () => (
    <Section title="Action Icons" count={actionIcons.length}>
      <IconGrid icons={actionIcons} />
    </Section>
  ),
};

export const InteriorDesign: Story = {
  render: () => (
    <Section title="Interior Design Icons" count={interiorDesignIcons.length}>
      <IconGrid icons={interiorDesignIcons} />
    </Section>
  ),
};

export const ConsultationMarketplace: Story = {
  render: () => (
    <Section
      title="Consultation & Marketplace"
      count={consultationIcons.length}
    >
      <IconGrid icons={consultationIcons} />
    </Section>
  ),
};

export const FinancialCommunication: Story = {
  render: () => (
    <Section title="Financial & Communication" count={financialIcons.length}>
      <IconGrid icons={financialIcons} />
    </Section>
  ),
};

export const StatusDashboard: Story = {
  render: () => (
    <Section title="Status & Dashboard" count={statusIcons.length}>
      <IconGrid icons={statusIcons} />
    </Section>
  ),
};

/* ------------------------------------------------------------------ */
/*  Size comparison                                                   */
/* ------------------------------------------------------------------ */

export const Sizes: Story = {
  render: () => {
    const SampleIcon = allIcons[0].icon;
    const sizes = [16, 20, 24, 32, 40, 48] as const;
    return (
      <div className="flex flex-col gap-6">
        <h3 className="text-lg font-bold text-foreground">Size Scale</h3>
        <div className="flex items-end gap-6">
          {sizes.map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <SampleIcon size={s} className="text-foreground" />
              <span className="text-xs text-muted-foreground">{s}px</span>
            </div>
          ))}
        </div>
      </div>
    );
  },
};

/* ------------------------------------------------------------------ */
/*  Color theming                                                     */
/* ------------------------------------------------------------------ */

export const ColorTheming: Story = {
  render: () => {
    const sampleIcons = allIcons.slice(0, 6);
    const colors = [
      { label: "Default", className: "text-foreground" },
      { label: "Muted", className: "text-muted-foreground" },
      { label: "Primary", className: "text-primary" },
      { label: "Success", className: "text-success" },
      { label: "Warning", className: "text-amber-500" },
      { label: "Destructive", className: "text-destructive" },
    ];
    return (
      <div className="flex flex-col gap-6">
        <h3 className="text-lg font-bold text-foreground">Color Theming</h3>
        <p className="text-sm text-muted-foreground">
          Icons inherit{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
            currentColor
          </code>{" "}
          so they automatically adapt to any text color class.
        </p>
        <div className="grid grid-cols-6 gap-4">
          {colors.map(({ label, className }) => (
            <div key={label} className="flex flex-col items-center gap-3">
              <span className="text-xs font-medium text-muted-foreground">
                {label}
              </span>
              <div className={`flex gap-2 ${className}`}>
                {sampleIcons.map(({ name, icon: IC }) => (
                  <IC key={name} size={24} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  },
};

/* ------------------------------------------------------------------ */
/*  Section helper                                                    */
/* ------------------------------------------------------------------ */

function Section({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        <span className="rounded bg-muted px-2 py-1 text-xs text-muted-foreground">
          {count} Icons
        </span>
      </div>
      {children}
    </div>
  );
}

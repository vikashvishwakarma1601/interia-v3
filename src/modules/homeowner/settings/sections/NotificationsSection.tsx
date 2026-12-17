"use client";

import * as React from "react";

import { DashboardSettingsSection } from "@/modules/homeowner/components/dashboard-settings-section/DashboardSettingsSection";

import { Switch, Typography } from "@/components/ui";

const ROWS = [
  {
    id: "email",
    title: "Email Notifications",
    description: "Weekly project digests and direct message alerts.",
    defaultChecked: true,
  },
  {
    id: "sms",
    title: "SMS Alerts",
    description: "Instant alerts for urgent designer consultations.",
    defaultChecked: false,
  },
  {
    id: "push",
    title: "Push Notifications",
    description: "Real-time browser notifications for new inspirations.",
    defaultChecked: true,
  },
] as const;

function NotificationsSection() {
  return (
    <DashboardSettingsSection
      title="Notifications"
      description="Choose how you want to be alerted about project updates and designer messages."
    >
      <div className="flex flex-col gap-4">
        {ROWS.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between gap-4 border-b border-border py-2 last:border-b-0"
          >
            <div className="min-w-0 flex-1">
              <Typography
                variant="bodySmallBold"
                color="default"
                className="text-foreground"
                as="p"
              >
                {row.title}
              </Typography>
              <Typography
                variant="caption"
                color="muted"
                className="text-muted-foreground"
                as="p"
              >
                {row.description}
              </Typography>
            </div>
            <Switch
              name={`notify-${row.id}`}
              defaultChecked={row.defaultChecked}
              className="shrink-0 [&>button]:shrink-0"
            />
          </div>
        ))}
      </div>
    </DashboardSettingsSection>
  );
}

NotificationsSection.displayName = "NotificationsSection";

export { NotificationsSection };

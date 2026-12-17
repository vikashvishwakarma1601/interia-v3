"use client";

import * as React from "react";

import { Lock } from "lucide-react";

import { GoogleIcon } from "@/modules/auth/shared/GoogleIcon";
import { DashboardSecuritySettingRow } from "@/modules/homeowner/components/dashboard-security-setting-row/DashboardSecuritySettingRow";
import { DashboardSettingsSection } from "@/modules/homeowner/components/dashboard-settings-section/DashboardSettingsSection";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

function SecuritySection() {
  return (
    <DashboardSettingsSection
      title="Security"
      description="Manage your credentials and connected authentication methods."
    >
      <div className="flex flex-col gap-6">
        <DashboardSecuritySettingRow
          icon={
            <Icon
              icon={Lock}
              iconVariant="lucide"
              size="md"
              color="inherit"
              className="text-foreground"
            />
          }
          title="Password"
          subtitle="Last changed 4 months ago"
          action={
            <button type="button" className="shrink-0">
              <Typography
                variant="overline"
                color="primary"
                className="tracking-widest text-primary"
                as="span"
              >
                Update
              </Typography>
            </button>
          }
        />
        <DashboardSecuritySettingRow
          icon={<GoogleIcon />}
          title="Google Account"
          subtitle="Connected to julian.t@gmail.com"
          action={
            <button type="button" className="shrink-0">
              <Typography
                variant="overline"
                color="muted"
                className="tracking-widest text-muted-foreground"
                as="span"
              >
                Disconnect
              </Typography>
            </button>
          }
        />
      </div>
    </DashboardSettingsSection>
  );
}

SecuritySection.displayName = "SecuritySection";

export { SecuritySection };

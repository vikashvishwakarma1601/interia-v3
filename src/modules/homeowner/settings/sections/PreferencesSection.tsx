"use client";

import * as React from "react";

import { X } from "@/icons/lucide";

import { cn } from "@/lib/utils";
import { DashboardSettingsSection } from "@/modules/homeowner/components/dashboard-settings-section/DashboardSettingsSection";
import {
  HOMEOWNER_SETTINGS_BUDGET_OPTIONS,
  HOMEOWNER_SETTINGS_EXTRA_STYLES,
  HOMEOWNER_SETTINGS_PROJECT_TYPE_OPTIONS,
} from "@/modules/homeowner/settings/constants";
import { HOMEOWNER_SETTINGS_INITIAL_STYLES } from "@/mocks/homeowner-settings";

import { Icon } from "@/icons/Icon";
import { Select, Button } from "@/components/ui";

function PreferencesSection() {
  const [styles, setStyles] = React.useState<{ id: string; label: string }[]>([
    ...HOMEOWNER_SETTINGS_INITIAL_STYLES,
  ]);
  const [extraIndex, setExtraIndex] = React.useState(0);

  const addStyle = () => {
    const next =
      HOMEOWNER_SETTINGS_EXTRA_STYLES[
        extraIndex % HOMEOWNER_SETTINGS_EXTRA_STYLES.length
      ];
    setExtraIndex((i) => i + 1);
    const id = `extra-${extraIndex}`;
    if (styles.some((s) => s.label === next)) return;
    setStyles((s) => [...s, { id, label: next }]);
  };

  const removeStyle = (id: string) => {
    setStyles((s) => s.filter((x) => x.id !== id));
  };

  return (
    <DashboardSettingsSection
      title="Project Preferences"
      description="Tailor your editorial experience based on your design aesthetic and budget."
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <span className="px-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            Aesthetic Styles
          </span>
          <div className="flex flex-wrap gap-2">
            {styles.map((s) => (
              <span
                key={s.id}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-1.5",
                  "bg-primary/10 text-primary",
                )}
              >
                <span className="text-xs font-bold uppercase tracking-wide">
                  {s.label}
                </span>
                <Button
                  variant="plain"
                  type="button"
                  className="rounded-full p-0.5 text-primary hover:bg-primary/10"
                  aria-label={`Remove ${s.label}`}
                  onClick={() => removeStyle(s.id)}
                >
                  <Icon
                    icon={X}
                    iconVariant="lucide"
                    size="xs"
                    color="inherit"
                    className="text-primary"
                  />
                </Button>
              </span>
            ))}
            <Button
              variant="plain"
              type="button"
              className="rounded-full bg-muted px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground transition-colors hover:bg-muted"
              onClick={addStyle}
            >
              + Add Style
            </Button>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Select
            label="Budget Range"
            name="budget"
            options={[...HOMEOWNER_SETTINGS_BUDGET_OPTIONS]}
            defaultValue="100-250"
            placeholder="Select budget"
            fullWidth
          />
          <Select
            label="Project Type"
            name="projectType"
            options={[...HOMEOWNER_SETTINGS_PROJECT_TYPE_OPTIONS]}
            defaultValue="full"
            placeholder="Select type"
            fullWidth
          />
        </div>
      </div>
    </DashboardSettingsSection>
  );
}

PreferencesSection.displayName = "PreferencesSection";

export { PreferencesSection };

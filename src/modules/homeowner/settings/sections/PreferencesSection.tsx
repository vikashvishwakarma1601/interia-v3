"use client";

import * as React from "react";

import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import { DashboardSettingsSection } from "@/modules/homeowner/components/dashboard-settings-section/DashboardSettingsSection";

import { Icon } from "@/components/shared/icon/icon";
import { Select } from "@/components/ui";

const BUDGET_OPTIONS = [
  { value: "50-100", label: "$50k - $100k" },
  { value: "100-250", label: "$100k - $250k" },
  { value: "250-500", label: "$250k - $500k" },
  { value: "500+", label: "$500k+" },
];

const PROJECT_TYPE_OPTIONS = [
  { value: "full", label: "Full Renovation" },
  { value: "partial", label: "Partial Remodel" },
  { value: "new", label: "New Build" },
  { value: "staging", label: "Staging Only" },
];

const EXTRA_STYLES = ["Japandi", "Industrial", "Scandi", "Coastal"] as const;

type StyleId = string;

const INITIAL_STYLES: { id: StyleId; label: string }[] = [
  { id: "brutalist", label: "Brutalist" },
  { id: "mid-century", label: "Mid-Century" },
];

function PreferencesSection() {
  const [styles, setStyles] = React.useState(INITIAL_STYLES);
  const [extraIndex, setExtraIndex] = React.useState(0);

  const addStyle = () => {
    const next = EXTRA_STYLES[extraIndex % EXTRA_STYLES.length];
    setExtraIndex((i) => i + 1);
    const id = `extra-${extraIndex}`;
    if (styles.some((s) => s.label === next)) return;
    setStyles((s) => [...s, { id, label: next }]);
  };

  const removeStyle = (id: StyleId) => {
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
                <button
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
                </button>
              </span>
            ))}
            <button
              type="button"
              className="rounded-full bg-muted px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground transition-colors hover:bg-muted"
              onClick={addStyle}
            >
              + Add Style
            </button>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Select
            label="Budget Range"
            name="budget"
            options={BUDGET_OPTIONS}
            defaultValue="100-250"
            placeholder="Select budget"
            fullWidth
          />
          <Select
            label="Project Type"
            name="projectType"
            options={PROJECT_TYPE_OPTIONS}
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

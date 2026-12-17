"use client";

import * as React from "react";

import { toast } from "sonner";

import { HOMEOWNER_HUB_HEADER } from "@/mocks/homeowner-hub-headings";
import { HomeownerPageHeader } from "@/modules/homeowner/components/homeowner-hub/HomeownerPageHeader";
import { NotificationsSection } from "@/modules/homeowner/settings/sections/NotificationsSection";
import { PersonalSection } from "@/modules/homeowner/settings/sections/PersonalSection";
import { PreferencesSection } from "@/modules/homeowner/settings/sections/PreferencesSection";
import { SecuritySection } from "@/modules/homeowner/settings/sections/SecuritySection";

import { Button } from "@/components/ui";

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=192&h=192&fit=crop&q=80";

function Settings() {
  const [profileSrc, setProfileSrc] = React.useState<string | undefined>(
    DEFAULT_AVATAR,
  );

  const h = HOMEOWNER_HUB_HEADER.settings;
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background">
      <div className="shrink-0 border-b border-border bg-background px-6 py-4 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <HomeownerPageHeader eyebrow={h.eyebrow} title={h.title} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        <form
          className="mx-auto flex max-w-5xl flex-col gap-20 px-6 py-10 lg:px-12"
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Your settings were saved.", {
              description: "We’ll apply updates to your homeowner profile.",
            });
          }}
        >
          <PersonalSection
            profileSrc={profileSrc}
            onProfileSrcChange={setProfileSrc}
          />
          <PreferencesSection />
          <SecuritySection />
          <NotificationsSection />
        </form>
      </div>
      <div className="flex justify-end px-6 py-4 bg-card">
        <Button
          type="button"
          variant="primary"
          size="md"
          className="rounded-full px-6 shadow-md"
          // onClick={onSave}
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
}

Settings.displayName = "Settings";

export default Settings;

"use client";

import * as React from "react";

import { Camera, MapPin } from "lucide-react";

import { DashboardSettingsSection } from "@/modules/homeowner/components/dashboard-settings-section/DashboardSettingsSection";

import { Avatar } from "@/components/shared/avatar/avatar";
import { Icon } from "@/components/shared/icon/icon";
import { Button, Input, Typography } from "@/components/ui";

interface PersonalSectionProps {
  profileSrc: string | undefined;
  onProfileSrcChange: (src: string | undefined) => void;
}

function PersonalSection({
  profileSrc,
  onProfileSrcChange,
}: PersonalSectionProps) {
  const fileRef = React.useRef<HTMLInputElement>(null);

  return (
    <DashboardSettingsSection
      title="Personal Info"
      description="Update your contact details and location to receive accurate project matches."
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="relative shrink-0">
            <Avatar
              src={profileSrc}
              alt="Profile"
              fallback="JT"
              className="size-24 border-2 border-background shadow-sm"
            />
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/gif"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onProfileSrcChange(URL.createObjectURL(f));
              }}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <Typography
              variant="bodySmallBold"
              color="default"
              className="text-foreground"
              as="p"
            >
              Profile Photo
            </Typography>
            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                variant="primary"
                size="sm"
                className="rounded-full uppercase tracking-wider shadow-md"
                leftIcon={
                  <Icon
                    icon={Camera}
                    iconVariant="lucide"
                    size="sm"
                    color="inherit"
                    className="text-white"
                  />
                }
                onClick={() => fileRef.current?.click()}
              >
                Update Image
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full border-border uppercase tracking-wider text-muted-foreground"
                onClick={() => onProfileSrcChange(undefined)}
              >
                Remove
              </Button>
            </div>
            <Typography
              variant="caption"
              color="muted"
              className="uppercase tracking-tight text-muted-foreground"
              as="p"
            >
              JPG, GIF or PNG. Max size 2MB
            </Typography>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Input
            label="First Name"
            name="firstName"
            defaultValue="Julian"
            autoComplete="given-name"
          />
          <Input
            label="Last Name"
            name="lastName"
            defaultValue="Thorne"
            autoComplete="family-name"
          />
        </div>

        <Input
          label="Email Address"
          name="email"
          type="email"
          defaultValue="julian.t@editorial.com"
          autoComplete="email"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <Input
            label="Phone Number"
            name="phone"
            type="tel"
            defaultValue="+1 (555) 928-3011"
            autoComplete="tel"
          />
          <Input
            label="Location"
            name="location"
            defaultValue="Brooklyn, NY"
            autoComplete="address-level2"
            leftElement={
              <Icon
                icon={MapPin}
                iconVariant="lucide"
                size="md"
                color="inherit"
                className="text-muted-foreground"
              />
            }
          />
        </div>
      </div>
    </DashboardSettingsSection>
  );
}

PersonalSection.displayName = "PersonalSection";

export { PersonalSection };

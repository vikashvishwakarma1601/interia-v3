"use client";

import * as React from "react";

import { toast } from "sonner";

import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import { joinProfessionalName } from "@/modules/professional/lib/formatProfessional";
import {
  PROFESSIONAL_PROFILE_FORM_COPY,
  PROFESSIONAL_TOAST_COPY,
} from "@/modules/professional/constants";
import { Button, Input, Label } from "@/components/ui";

interface StudioProfileFormProps {
  onSaved?: () => void;
}

function StudioProfileForm({ onSaved }: StudioProfileFormProps) {
  const { profile, updateProfile } = useProfessional();
  const [studioName, setStudioName] = React.useState(profile.studioName);
  const [firstName, setFirstName] = React.useState(profile.firstName);
  const [lastName, setLastName] = React.useState(profile.lastName);
  const [city, setCity] = React.useState(profile.city);
  const [email, setEmail] = React.useState(profile.email);
  const [phone, setPhone] = React.useState(profile.phone);

  React.useEffect(() => {
    setStudioName(profile.studioName);
    setFirstName(profile.firstName);
    setLastName(profile.lastName);
    setCity(profile.city);
    setEmail(profile.email);
    setPhone(profile.phone);
  }, [profile]);

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        updateProfile({
          ...profile,
          studioName,
          firstName,
          lastName,
          contactName: joinProfessionalName(firstName, lastName),
          city,
          email,
          phone,
        });
        toast.success(PROFESSIONAL_TOAST_COPY.profileUpdated);
        onSaved?.();
      }}
    >
      <Label className="flex flex-col gap-1.5">
        <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
          {PROFESSIONAL_PROFILE_FORM_COPY.studioName}
        </span>
        <Input
          appearance="plain"
          type="text"
          required
          value={studioName}
          onChange={(event) => setStudioName(event.target.value)}
          className="rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground focus:border-primary focus:ring-0 focus:outline-none"
        />
      </Label>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PROFILE_FORM_COPY.firstName}
          </span>
          <Input
            appearance="plain"
            type="text"
            required
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            className="rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground focus:border-primary focus:ring-0 focus:outline-none"
          />
        </Label>
        <Label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PROFILE_FORM_COPY.lastName}
          </span>
          <Input
            appearance="plain"
            type="text"
            required
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            className="rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground focus:border-primary focus:ring-0 focus:outline-none"
          />
        </Label>
      </div>
      <Label className="flex flex-col gap-1.5">
        <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
          {PROFESSIONAL_PROFILE_FORM_COPY.city}
        </span>
        <Input
          appearance="plain"
          type="text"
          required
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className="rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground focus:border-primary focus:ring-0 focus:outline-none"
        />
      </Label>
      <Label className="flex flex-col gap-1.5">
        <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
          {PROFESSIONAL_PROFILE_FORM_COPY.email}
        </span>
        <Input
          appearance="plain"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground focus:border-primary focus:ring-0 focus:outline-none"
        />
      </Label>
      <Label className="flex flex-col gap-1.5">
        <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
          {PROFESSIONAL_PROFILE_FORM_COPY.phone}
        </span>
        <Input
          appearance="plain"
          type="tel"
          required
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className="rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground focus:border-primary focus:ring-0 focus:outline-none"
        />
      </Label>
      <div className="flex justify-end">
        <Button
          variant="plain"
          type="submit"
          className="rounded-full bg-primary px-6 py-2.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-primary-foreground hover:bg-primary-hover"
        >
          {PROFESSIONAL_PROFILE_FORM_COPY.save}
        </Button>
      </div>
    </form>
  );
}

StudioProfileForm.displayName = "StudioProfileForm";

export { StudioProfileForm };

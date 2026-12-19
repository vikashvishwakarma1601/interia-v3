"use client";

import * as React from "react";

import { Bell, Camera, CheckCircle, Coins, Lock } from "@/icons/phosphor";
import Image from "next/image";
import { toast } from "sonner";

import {
  HOMEOWNER_CRM_AVATAR_MAX_BYTES,
  HOMEOWNER_CRM_AVATAR_TYPES,
} from "@/modules/homeowner/crm/constants";
import { HomeownerCrmCommandBar } from "@/modules/homeowner/crm/components/HomeownerCrmCommandBar";
import { HomeownerCrmModal } from "@/modules/homeowner/crm/components/HomeownerCrmModal";
import { useHomeownerCrm } from "@/modules/homeowner/crm/HomeownerCrmProvider";
import {
  getHomeownerCrmInitials,
  joinHomeownerCrmName,
} from "@/modules/homeowner/crm/lib/formatHomeownerCrm";

import { Icon } from "@/icons/Icon";
import { Button, Checkbox, Input, Label } from "@/components/ui";

function HomeownerCrmProfile() {
  const {
    credits,
    profile,
    addCredit,
    updateProfile,
    setEmailAlerts,
    setAvatarSrc,
    markPasswordUpdated,
  } = useHomeownerCrm();

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [firstName, setFirstName] = React.useState(profile.firstName);
  const [lastName, setLastName] = React.useState(profile.lastName);
  const [email, setEmail] = React.useState(profile.email);
  const [phone, setPhone] = React.useState(profile.phone);
  const [city, setCity] = React.useState(profile.city);
  const [saveBannerVisible, setSaveBannerVisible] = React.useState(false);
  const [passwordOpen, setPasswordOpen] = React.useState(false);
  const [currentPassword, setCurrentPassword] = React.useState("");
  const [nextPassword, setNextPassword] = React.useState("");

  React.useEffect(() => {
    setFirstName(profile.firstName);
    setLastName(profile.lastName);
    setEmail(profile.email);
    setPhone(profile.phone);
    setCity(profile.city);
  }, [profile]);

  const previewName = joinHomeownerCrmName(firstName, lastName) || profile.name;
  const previewInitials = getHomeownerCrmInitials(previewName);

  function saveProfile() {
    updateProfile({
      ...profile,
      firstName,
      lastName,
      name: previewName,
      email,
      phone,
      city,
    });
    setSaveBannerVisible(true);
  }

  function handleAvatarChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (
      !HOMEOWNER_CRM_AVATAR_TYPES.includes(
        file.type as (typeof HOMEOWNER_CRM_AVATAR_TYPES)[number],
      )
    ) {
      toast.error("Use a JPG, GIF, or PNG image.");
      return;
    }

    if (file.size > HOMEOWNER_CRM_AVATAR_MAX_BYTES) {
      toast.error("Profile photos must be 2MB or smaller.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <>
      <HomeownerCrmCommandBar
        title={profile.name}
        eyebrow="Account Profile"
        variant="profile"
        onSaveProfile={saveProfile}
      />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-4 py-8 sm:px-6 md:px-10">
        {saveBannerVisible ? (
          <div className="flex items-center justify-between gap-3 rounded-[20px] border border-success/30 bg-success/10 px-4 py-3 text-success">
            <div className="flex items-center gap-2">
              <Icon icon={CheckCircle} size="sm" className="text-success" />
              <span className="font-sans text-[13px] leading-[18px]">
                Client profile and preferences saved.
              </span>
            </div>
            <Button
              variant="plain"
              type="button"
              onClick={() => setSaveBannerVisible(false)}
              className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] uppercase hover:underline"
            >
              Dismiss
            </Button>
          </div>
        ) : null}

        <section
          aria-labelledby="personal-info-heading"
          className="grid grid-cols-1 gap-6 border-b border-border pb-10 md:grid-cols-12 md:gap-8"
        >
          <div className="flex flex-col gap-1.5 md:col-span-4">
            <h2
              id="personal-info-heading"
              className="font-sans text-lg leading-6 font-semibold tracking-[-0.006em] text-foreground"
            >
              Personal Info
            </h2>
            <p className="font-sans text-[13px] leading-[18px] text-pretty text-muted-foreground">
              Contact information shared with interior studios only when you
              unlock or send an enquiry.
            </p>
          </div>

          <div className="flex flex-col gap-6 md:col-span-8">
            <div className="flex items-center gap-5">
              <div className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary font-sans text-lg font-semibold text-primary-foreground">
                {profile.avatarSrc ? (
                  <Image
                    src={profile.avatarSrc}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  previewInitials
                )}
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-sans text-xs leading-4 font-semibold tracking-[0.05em] text-foreground">
                  Profile Photo
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    className="h-8 px-4 text-[11px]"
                    leftIcon={
                      <Icon
                        icon={Camera}
                        size="xs"
                        className="text-primary-foreground"
                      />
                    }
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Update Image
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 border-border bg-card px-4 text-[11px]"
                    onClick={() => setAvatarSrc(null)}
                  >
                    Remove
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/gif"
                    className="sr-only"
                    onChange={handleAvatarChange}
                  />
                </div>
                <span className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                  JPG, GIF OR PNG. MAX SIZE 2MB
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="First Name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
              />
              <Input
                label="Last Name"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
              />
            </div>

            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Phone Number"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
              <Input
                label="Location"
                value={city}
                onChange={(event) => setCity(event.target.value)}
              />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="security-heading"
          className="grid grid-cols-1 gap-6 pb-6 md:grid-cols-12 md:gap-8"
        >
          <div className="flex flex-col gap-1.5 md:col-span-4">
            <h2
              id="security-heading"
              className="font-sans text-lg leading-6 font-semibold tracking-[-0.006em] text-foreground"
            >
              Credits & Security
            </h2>
            <p className="font-sans text-[13px] leading-[18px] text-pretty text-muted-foreground">
              Manage your proposal unlock credits, response notifications, and
              password security.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:col-span-8">
            <div className="flex items-center justify-between gap-4 rounded-[20px] border border-border bg-card p-4 shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[14px] bg-muted text-foreground">
                  <Icon icon={Coins} size="md" className="text-foreground" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
                    Proposal Unlock Credits
                  </span>
                  <span className="font-sans text-[13px] leading-[18px] text-muted-foreground tabular-nums">
                    {credits} credits remaining for unlocking studio quotes
                  </span>
                </div>
              </div>
              <Button
                variant="plain"
                type="button"
                onClick={addCredit}
                className="shrink-0 font-sans text-xs leading-4 font-semibold tracking-[0.05em] text-primary uppercase hover:underline"
              >
                Add Credit
              </Button>
            </div>

            <Label className="flex cursor-pointer items-center justify-between gap-4 rounded-[20px] border border-border bg-card p-4 shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[14px] bg-muted text-foreground">
                  <Icon icon={Bell} size="md" className="text-foreground" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
                    Email alerts on new studio responses
                  </span>
                  <span className="font-sans text-[13px] leading-[18px] text-muted-foreground">
                    Receive a summary when a verified studio submits a proposal.
                  </span>
                </div>
              </div>
              <Checkbox
                checked={profile.emailAlerts}
                onCheckedChange={setEmailAlerts}
                className="shrink-0"
              />
            </Label>

            <div className="flex items-center justify-between gap-4 rounded-[20px] border border-border bg-card p-4 shadow-sm">
              <div className="flex items-center gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[14px] bg-muted text-foreground">
                  <Icon icon={Lock} size="md" className="text-foreground" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
                    Password
                  </span>
                  <span className="font-sans text-[13px] leading-[18px] text-muted-foreground">
                    {profile.passwordStatus}
                  </span>
                </div>
              </div>
              <Button
                variant="plain"
                type="button"
                onClick={() => {
                  setCurrentPassword("");
                  setNextPassword("");
                  setPasswordOpen(true);
                }}
                className="shrink-0 font-sans text-xs leading-4 font-semibold tracking-[0.05em] text-primary uppercase hover:underline"
              >
                Update
              </Button>
            </div>
          </div>
        </section>
      </main>

      <HomeownerCrmModal
        open={passwordOpen}
        title="Update Password"
        titleId="pw-modal-title"
        onClose={() => setPasswordOpen(false)}
        className="max-w-md"
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!currentPassword.trim() || !nextPassword.trim()) return;
            markPasswordUpdated();
            setPasswordOpen(false);
            toast.success("Password updated.");
          }}
        >
          <Input
            label="Current Password"
            type="password"
            value={currentPassword}
            required
            onChange={(event) => setCurrentPassword(event.target.value)}
          />
          <Input
            label="New Password"
            type="password"
            value={nextPassword}
            required
            onChange={(event) => setNextPassword(event.target.value)}
          />
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setPasswordOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Update Password
            </Button>
          </div>
        </form>
      </HomeownerCrmModal>
    </>
  );
}

HomeownerCrmProfile.displayName = "HomeownerCrmProfile";

export default HomeownerCrmProfile;

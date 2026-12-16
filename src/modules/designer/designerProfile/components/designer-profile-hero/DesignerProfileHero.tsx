"use client";

import * as React from "react";

import {
  Buildings,
  Calendar,
  Camera,
  ChatCircle,
  Clock,
  MapPin,
  ShareNetwork,
} from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Avatar } from "@/components/shared/avatar/avatar";
import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

interface DesignerProfileHeroProps {
  studioName: string;
  taglineLines: string[];
  avatarUrl: string;
  locationLabel: string;
  experienceLabel: string;
  focusLabel: string;
  onBookConsultation?: () => void;
  onSendMessage?: () => void;
  onShareProfile?: () => void;
  className?: string;
}

function DesignerProfileHero({
  studioName,
  taglineLines,
  avatarUrl,
  locationLabel,
  experienceLabel,
  focusLabel,
  onBookConsultation,
  onSendMessage,
  onShareProfile,
  className,
}: DesignerProfileHeroProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 border-b border-primary/10 pb-8 lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <div className="relative shrink-0">
          <div className="ring-4 ring-primary/5 ring-offset-0 rounded-full">
            <Avatar
              src={avatarUrl}
              alt=""
              fallback={studioName}
              size="2xl"
              className="size-40 border-0 bg-primary/20 shadow-none"
            />
          </div>
          <button
            type="button"
            className="absolute right-1 bottom-1 flex size-8 items-center justify-center rounded-full border-4 border-canvas bg-primary text-white transition-colors hover:bg-primary/90"
            aria-label="Update profile photo"
          >
            <Icon
              icon={Camera}
              size="sm"
              color="inherit"
              className="text-white"
            />
          </button>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Typography
            variant="headline1"
            color="default"
            className="font-extrabold text-slate-900 text-4xl leading-10 tracking-tight"
            as="h1"
          >
            {studioName}
          </Typography>
          {taglineLines.map((line) => (
            <Typography
              key={line}
              variant="subtitle1"
              color="muted"
              className="text-lg leading-7 text-slate-600"
              as="p"
            >
              {line}
            </Typography>
          ))}
          <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
              <Icon
                icon={MapPin}
                size="sm"
                color="primary"
                className="text-primary"
              />
              {locationLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-900 opacity-70">
              <Icon
                icon={Clock}
                size="sm"
                color="inherit"
                className="text-slate-900 opacity-70"
              />
              {experienceLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-900 opacity-70">
              <Icon
                icon={Buildings}
                size="sm"
                color="inherit"
                className="text-slate-900 opacity-70"
              />
              {focusLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="flex w-full shrink-0 flex-col gap-3 sm:max-w-xs lg:w-72">
        <Button
          type="button"
          variant="primary"
          size="lg"
          className="h-12 w-full rounded-xl px-8 text-base leading-6 shadow-none"
          leftIcon={
            <Icon
              icon={Calendar}
              size="md"
              color="inherit"
              className="text-white"
            />
          }
          onClick={onBookConsultation}
        >
          Book a Consultation
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="h-14 w-full rounded-xl border-2 px-8 py-0 text-base leading-6"
          leftIcon={<Icon icon={ChatCircle} size="md" color="primary" />}
          onClick={onSendMessage}
        >
          Send a Message
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="h-14 w-full rounded-xl border-2 px-8 py-0 text-base leading-6"
          onClick={onShareProfile}
        >
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon icon={ShareNetwork} size="md" color="primary" />
          </span>
          Share Profile
        </Button>
      </div>
    </div>
  );
}

DesignerProfileHero.displayName = "DesignerProfileHero";

export { DesignerProfileHero };
export type { DesignerProfileHeroProps };

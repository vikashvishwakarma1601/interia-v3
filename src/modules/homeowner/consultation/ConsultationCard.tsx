"use client";

import * as React from "react";

import { Calendar, Clock, Phone, Star, Video } from "@/icons/lucide";

import { cn } from "@/lib/utils";
import type { HomeownerConsultationItem } from "@/mocks/homeowner-consultation";

import { Avatar } from "@/components/shared/avatar/avatar";
import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

function modeIcon(mode: string) {
  const m = mode.toLowerCase();
  if (m.includes("phone")) return Phone;
  if (m.includes("video")) return Video;
  return Video;
}

export interface ConsultationCardProps {
  item: HomeownerConsultationItem;
}

function ConsultationCard({ item }: ConsultationCardProps) {
  const { variant } = item;
  const ModeIc = modeIcon(item.modeLabel || "Video Call");

  const isConfirmed = variant === "confirmed";
  const isRescheduled = variant === "rescheduled";
  const isCompleted = variant === "completed";

  const isMobile = !true;

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm",
        variant === "rescheduled" && "shadow-sm",
        isCompleted &&
          "opacity-60 border border-dashed border-border bg-muted/50 p-6",
      )}
    >
      <div className="relative flex flex-col gap-6 sm:flex-row">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-muted">
          <Avatar
            src={item.designerAvatar}
            alt=""
            fallback={item.designerName.slice(0, 2)}
            className="size-full rounded-none"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <Typography
                variant="body"
                color="default"
                className="font-medium text-foreground"
                as="h3"
              >
                {item.designerName}
              </Typography>
              <Typography
                variant="bodySmallMedium"
                color="muted"
                className="mt-0.5 text-muted-foreground"
                as="p"
              >
                {item.designerTitle}
              </Typography>
            </div>
            {isConfirmed ? (
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                Confirmed
              </span>
            ) : isRescheduled ? (
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Rescheduled
              </span>
            ) : (
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Completed
              </span>
            )}
          </div>

          {!isMobile && (
            <div
              className={cn(
                "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4",
                variant === "rescheduled" && "opacity-75",
              )}
            >
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <Icon
                  icon={Calendar}
                  iconVariant="lucide"
                  size="sm"
                  color="inherit"
                  className="text-muted-foreground"
                />
                <Typography
                  variant="label"
                  className="font-bold text-muted-foreground"
                  as="span"
                >
                  {item.dateLabel}
                </Typography>
              </span>
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <Icon
                  icon={Clock}
                  iconVariant="lucide"
                  size="sm"
                  color="inherit"
                  className="text-muted-foreground"
                />
                <Typography
                  variant="label"
                  className="font-bold text-muted-foreground"
                  as="span"
                >
                  {item.timeLabel}
                </Typography>
              </span>
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <Icon
                  icon={ModeIc}
                  iconVariant="lucide"
                  size="sm"
                  color="inherit"
                  className="text-muted-foreground"
                />
                <Typography
                  variant="label"
                  className="font-bold text-muted-foreground"
                  as="span"
                >
                  {item.modeLabel}
                </Typography>
              </span>
            </div>
          )}
        </div>
      </div>

      {isMobile && (
        <div
          className={cn(
            "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4",
            variant === "rescheduled" && "opacity-75",
          )}
        >
          <span className="inline-flex items-center gap-2 text-muted-foreground">
            <Icon
              icon={Calendar}
              iconVariant="lucide"
              size="sm"
              color="inherit"
              className="text-muted-foreground"
            />
            <Typography
              variant="label"
              className="font-bold text-muted-foreground"
              as="span"
            >
              {item.dateLabel}
            </Typography>
          </span>
          <span className="inline-flex items-center gap-2 text-muted-foreground">
            <Icon
              icon={Clock}
              iconVariant="lucide"
              size="sm"
              color="inherit"
              className="text-muted-foreground"
            />
            <Typography
              variant="label"
              className="font-bold text-muted-foreground"
              as="span"
            >
              {item.timeLabel}
            </Typography>
          </span>
          <span className="inline-flex items-center gap-2 text-muted-foreground">
            <Icon
              icon={ModeIc}
              iconVariant="lucide"
              size="sm"
              color="inherit"
              className="text-muted-foreground"
            />
            <Typography
              variant="label"
              className="font-bold text-muted-foreground"
              as="span"
            >
              {item.modeLabel}
            </Typography>
          </span>
        </div>
      )}

      <div className="relative mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-6">
        {isConfirmed ? (
          <>
            <Button
              variant="primary"
              size="sm"
              className="rounded-md shadow-md"
              type="button"
            >
              Join Meeting
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-md border-border text-foreground"
              type="button"
            >
              Reschedule
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="ml-auto rounded-md font-bold text-destructive hover:bg-destructive/10 hover:text-destructive"
              type="button"
            >
              Cancel
            </Button>
          </>
        ) : isRescheduled ? (
          <>
            <Button
              variant="secondary"
              size="sm"
              className="rounded-md bg-primary/5 text-primary hover:bg-primary/10"
              type="button"
            >
              Update Details
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="ml-auto rounded-md border-border text-foreground"
              type="button"
            >
              Cancel Request
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="plain"
              type="button"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-muted-foreground transition-colors hover:bg-muted"
            >
              <Icon icon={Star} iconVariant="lucide" size="sm" />
              Leave a Review
            </Button>
            <Button
              variant="plain"
              type="button"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-muted-foreground transition-colors hover:bg-muted"
            >
              <Icon icon={Calendar} iconVariant="lucide" size="sm" />
              View Notes
            </Button>
          </>
        )}
      </div>
    </article>
  );
}

ConsultationCard.displayName = "ConsultationCard";

export { ConsultationCard };

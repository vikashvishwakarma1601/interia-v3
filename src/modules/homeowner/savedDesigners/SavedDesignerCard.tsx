"use client";

import * as React from "react";

import { MessageCircle, Heart, Star } from "@/icons/lucide";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import type { HomeownerSavedDesignerDisplay } from "@/mocks/homeowner-saved-designers";

import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

function formatUsd(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export interface SavedDesignerCardProps {
  designer: HomeownerSavedDesignerDisplay;
  className?: string;
}

function SavedDesignerCard({ designer, className }: SavedDesignerCardProps) {
  const router = useRouter();
  const hero = designer.portfolioSrcs[0];
  const { profileHref } = designer;

  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm",
        className,
      )}
    >
      <div className="relative h-64 w-full shrink-0 overflow-hidden">
        <Image
          src={hero}
          alt=""
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          priority={false}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/90 via-foreground/20 to-transparent opacity-70"
          aria-hidden
        />

        <Button
          variant="plain"
          type="button"
          className="absolute right-5 top-5 z-10 flex size-10 items-center justify-center rounded-full bg-card/10 text-white shadow-md backdrop-blur-md transition-colors hover:bg-card/20"
          aria-label="Remove from saved"
        >
          <Icon
            icon={Heart}
            iconVariant="lucide"
            size="sm"
            className="fill-white text-white"
          />
        </Button>

        <div className="absolute bottom-5 left-6 right-6 z-10 flex flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
              {designer.tagPrimary}
            </span>
            <span className="rounded-full bg-card/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              {designer.tagSecondary}
            </span>
          </div>
          <Typography
            variant="headline4"
            className="text-xl font-bold tracking-tight text-white"
            as="h3"
          >
            {designer.name}
          </Typography>
        </div>
      </div>

      <div className="flex flex-col gap-3.5 p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-1">
            <Icon
              icon={Star}
              iconVariant="lucide"
              size="sm"
              className="fill-primary text-primary"
            />
            <span className="text-sm font-normal text-foreground">
              {designer.rating}
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              ({designer.reviewCount})
            </span>
          </div>
          <div className="text-right">
            <Typography
              variant="caption"
              className="text-xs font-bold uppercase tracking-wide text-muted-foreground"
              as="p"
            >
              Starting At
            </Typography>
            <p className="text-base font-normal leading-6 text-foreground">
              {formatUsd(designer.startingAtUsd)}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 border-y border-border py-4">
          <div className="min-w-0 flex-1">
            <Typography
              variant="caption"
              className="text-xs font-bold uppercase tracking-wide text-muted-foreground"
              as="p"
            >
              Experience
            </Typography>
            <p className="text-xs font-bold text-foreground">
              {designer.yearsExperience} Years
            </p>
          </div>
          <div className="h-10 w-px bg-muted" aria-hidden />
          <div className="min-w-0 flex-1 pl-4">
            <Typography
              variant="caption"
              className="text-xs font-bold uppercase tracking-wide text-muted-foreground"
              as="p"
            >
              Projects
            </Typography>
            <p className="text-xs font-bold text-foreground">
              {designer.projectSummary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="primary"
            size="sm"
            className="h-9 gap-2 rounded-lg text-xs font-bold normal-case"
            type="button"
            asChild
          >
            <Link
              href="/homeowner/messages"
              className="inline-flex items-center justify-center gap-2"
            >
              <Icon
                icon={MessageCircle}
                iconVariant="lucide"
                size="sm"
                className="text-white"
              />
              Message
            </Link>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-9 rounded-lg border-0 bg-muted text-xs font-bold text-foreground normal-case hover:bg-muted"
            type="button"
            onClick={() => router.push(profileHref)}
          >
            View Profile
          </Button>
        </div>
      </div>
    </article>
  );
}

SavedDesignerCard.displayName = "SavedDesignerCard";

export { SavedDesignerCard };

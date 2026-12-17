"use client";

import * as React from "react";

import { MessageCircle, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import type { HomeownerSavedDesignerDisplay } from "@/mocks/homeowner-saved-designers";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

function formatUsd(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export interface SavedDesignerListRowProps {
  designer: HomeownerSavedDesignerDisplay;
}

function SavedDesignerListRow({ designer }: SavedDesignerListRowProps) {
  const router = useRouter();
  const hero = designer.portfolioSrcs[0];
  const { profileHref } = designer;

  return (
    <article className="flex flex-col gap-6 overflow-hidden rounded-xl border border-border bg-card p-4 shadow-md sm:flex-row sm:items-center sm:gap-8">
      <div className="relative mx-auto size-48 shrink-0 overflow-hidden rounded-lg sm:mx-0">
        <Image src={hero} alt="" fill className="object-cover" sizes="192px" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wide">
          <span className="text-primary">{designer.tagPrimary}</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">{designer.tagSecondary}</span>
        </div>
        <Typography
          variant="headline2"
          className="text-2xl font-bold text-foreground"
          as="h3"
        >
          {designer.name}
        </Typography>

        <div className="mt-4 flex flex-wrap items-center gap-6 text-sm">
          <span className="inline-flex items-center gap-1">
            <Icon
              icon={Star}
              iconVariant="lucide"
              size="sm"
              className="fill-primary text-primary"
            />
            <span className="font-normal text-foreground">
              {designer.rating}
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              ({designer.reviewCount} reviews)
            </span>
          </span>
          <span
            className="hidden h-4 w-px bg-muted sm:inline-block"
            aria-hidden
          />
          <div>
            <Typography
              variant="caption"
              className="text-xs font-bold uppercase tracking-wide text-muted-foreground"
              as="p"
            >
              Experience
            </Typography>
            <p className="text-sm font-bold text-foreground">
              {designer.yearsExperience} Years
            </p>
          </div>
          <span
            className="hidden h-4 w-px bg-muted sm:inline-block"
            aria-hidden
          />
          <div>
            <Typography
              variant="caption"
              className="text-xs font-bold uppercase tracking-wide text-muted-foreground"
              as="p"
            >
              Projects
            </Typography>
            <p className="text-sm font-bold text-foreground">
              {designer.projectSummary}
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm font-bold text-foreground">
          Starting at {formatUsd(designer.startingAtUsd)}
        </p>
      </div>

      <div className="flex w-full shrink-0 flex-col gap-3 sm:w-48">
        <Button
          variant="primary"
          size="sm"
          className="h-11 gap-2 rounded-lg text-xs font-bold"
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
          className="h-11 rounded-lg border-0 bg-muted text-xs font-bold text-foreground hover:bg-muted"
          type="button"
          onClick={() => router.push(profileHref)}
        >
          View Profile
        </Button>
      </div>
    </article>
  );
}

SavedDesignerListRow.displayName = "SavedDesignerListRow";

export { SavedDesignerListRow };

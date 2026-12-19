"use client";

import * as React from "react";

import {
  BookmarkSimple,
  EnvelopeSimple,
  MapPin,
  SealCheck,
} from "@/icons/phosphor";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { DesignerProfileQuickStats } from "@/modules/designer/designerProfile/components/designer-profile-quick-stats/DesignerProfileQuickStats";
import type { DesignerProfileStatBlock } from "@/modules/designer/designerProfile/types";

import { Icon } from "@/icons/Icon";
import { Badge } from "@/components/ui/badge/badge";
import { Button } from "@/components/ui/button/button";
import { Card } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography/typography";

interface DesignerProfileHeroProps {
  studioName: string;
  tagline: string;
  isVerified: boolean;
  locationLabel: string;
  styleTags: string[];
  stats: DesignerProfileStatBlock[];
  heroImageUrl: string;
  heroImageAlt: string;
  isSaved: boolean;
  onToggleSave: () => void;
  onEnquire: () => void;
  className?: string;
}

function DesignerProfileHero({
  studioName,
  tagline,
  isVerified,
  locationLabel,
  styleTags,
  stats,
  heroImageUrl,
  heroImageAlt,
  isSaved,
  onToggleSave,
  onEnquire,
  className,
}: DesignerProfileHeroProps) {
  return (
    <section
      aria-labelledby="studio-title"
      className={cn(
        "grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12",
        className,
      )}
    >
      <div className="flex flex-col gap-6 lg:col-span-6">
        <div className="flex flex-wrap items-center gap-2.5">
          {isVerified ? (
            <Badge
              variant="primary"
              size="md"
              className="uppercase tracking-[0.06em]"
              leftIcon={
                <Icon
                  icon={SealCheck}
                  size="xs"
                  weight="fill"
                  color="inherit"
                />
              }
            >
              Verified Studio
            </Badge>
          ) : null}
          <Badge
            variant="default"
            size="md"
            className="border-transparent bg-secondary uppercase tracking-[0.06em] text-muted-foreground"
            leftIcon={<Icon icon={MapPin} size="xs" color="inherit" />}
          >
            {locationLabel}
          </Badge>
        </div>

        <div className="flex flex-col gap-3">
          <Typography
            id="studio-title"
            as="h1"
            variant="headline1"
            className="text-balance text-[2rem] leading-[1.2] md:text-[3.5rem] md:leading-[1.1] lg:text-[3.5rem] lg:leading-[1.1]"
          >
            {studioName}
          </Typography>
          <Typography
            as="p"
            variant="body"
            color="muted"
            className="max-w-prose text-pretty"
          >
            {tagline}
          </Typography>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {styleTags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              size="md"
              className="bg-card uppercase tracking-[0.06em]"
            >
              {tag}
            </Badge>
          ))}
        </div>

        <DesignerProfileQuickStats stats={stats} />

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="primary"
            size="lg"
            leftIcon={<Icon icon={EnvelopeSimple} size="sm" color="inherit" />}
            onClick={onEnquire}
          >
            Make an Enquiry
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            aria-pressed={isSaved}
            leftIcon={
              <Icon
                icon={BookmarkSimple}
                size="sm"
                weight={isSaved ? "fill" : "regular"}
                color="inherit"
              />
            }
            onClick={onToggleSave}
          >
            {isSaved ? "Saved" : "Save Studio"}
          </Button>
        </div>
      </div>

      <Card className="gap-0 p-3 shadow-sm lg:col-span-6">
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-lg bg-muted">
          <Image
            src={heroImageUrl}
            alt={heroImageAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 640px"
          />
        </div>
      </Card>
    </section>
  );
}

DesignerProfileHero.displayName = "DesignerProfileHero";

export { DesignerProfileHero };
export type { DesignerProfileHeroProps };

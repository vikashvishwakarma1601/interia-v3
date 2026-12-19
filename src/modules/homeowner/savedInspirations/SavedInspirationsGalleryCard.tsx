"use client";

import * as React from "react";

import { Heart, Share2 } from "@/icons/lucide";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { SavedInspirationEntry } from "@/mocks/homeowner-saved-inspirations";

import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

export interface SavedInspirationsGalleryCardProps {
  item: SavedInspirationEntry;
  className?: string;
}

function SavedInspirationsGalleryCard({
  item,
  className,
}: SavedInspirationsGalleryCardProps) {
  const {
    href,
    imageUrl,
    title,
    primaryTag,
    secondaryTag,
    roomLabel,
    designerName,
  } = item;

  const share = React.useCallback(() => {
    const url =
      typeof window !== "undefined"
        ? new URL(href, window.location.origin).href
        : href;
    if (navigator.share) {
      void navigator.share({ title, url });
    } else {
      void navigator.clipboard.writeText(url);
    }
  }, [href, title]);

  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm",
        className,
      )}
    >
      <div className="relative h-64 w-full shrink-0 overflow-hidden">
        <Link
          href={href}
          className="absolute inset-0 z-0 block outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <Image
            src={imageUrl}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            priority={false}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/90 via-foreground/20 to-transparent opacity-80"
            aria-hidden
          />
          <div className="absolute bottom-5 left-6 right-16 space-y-2">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-primary px-2.5 py-0.5">
                <Typography
                  variant="caption"
                  className="text-xs font-bold uppercase tracking-wide text-white"
                  as="span"
                >
                  {primaryTag}
                </Typography>
              </span>
              {secondaryTag ? (
                <span className="rounded-full bg-card/20 px-2.5 py-0.5 backdrop-blur-sm">
                  <Typography
                    variant="caption"
                    className="text-xs font-bold uppercase tracking-wide text-white"
                    as="span"
                  >
                    {secondaryTag}
                  </Typography>
                </span>
              ) : null}
            </div>
            <Typography
              variant="headline4"
              className="text-xl font-bold tracking-tight text-white drop-shadow-sm"
              as="h3"
            >
              {title}
            </Typography>
          </div>
        </Link>

        <Button
          variant="plain"
          type="button"
          className="absolute right-5 top-5 z-10 flex size-10 items-center justify-center rounded-full bg-card/10 text-white shadow-md backdrop-blur-md transition-colors hover:bg-card/20"
          aria-label="Saved"
        >
          <Icon
            icon={Heart}
            iconVariant="lucide"
            size="sm"
            className="fill-white text-white"
          />
        </Button>
      </div>

      <div className="flex flex-col gap-3.5 p-6">
        <div className="flex items-start justify-between gap-4 border-y border-border py-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Room
            </p>
            <p className="text-xs font-bold text-foreground">{roomLabel}</p>
          </div>
          <div className="min-w-0 text-right">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Designer
            </p>
            <p className="truncate text-xs font-bold text-foreground">
              {designerName}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="primary"
            size="sm"
            className="rounded-lg text-xs"
            asChild
          >
            <Link
              href={href}
              className="inline-flex items-center justify-center gap-2"
            >
              View
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            type="button"
            className="rounded-lg border border-border bg-muted text-xs text-foreground hover:bg-muted"
            onClick={share}
          >
            <Icon
              icon={Share2}
              iconVariant="lucide"
              size="sm"
              className="text-muted-foreground"
            />
            Share
          </Button>
        </div>
      </div>
    </article>
  );
}

SavedInspirationsGalleryCard.displayName = "SavedInspirationsGalleryCard";

export { SavedInspirationsGalleryCard };

"use client";

import * as React from "react";

import { Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { SavedInspirationEntry } from "@/mocks/homeowner-saved-inspirations";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

export interface SavedInspirationsListRowProps {
  item: SavedInspirationEntry;
  className?: string;
}

function SavedInspirationsListRow({
  item,
  className,
}: SavedInspirationsListRowProps) {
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
        "flex flex-col gap-4 rounded-xl bg-white p-4 shadow-md sm:flex-row sm:items-stretch",
        className,
      )}
    >
      <Link
        href={href}
        className="relative h-40 w-full shrink-0 overflow-hidden rounded-lg sm:h-32 sm:w-32"
      >
        <Image
          src={imageUrl}
          alt=""
          fill
          className="object-cover"
          sizes="128px"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-primary/10 px-2 py-0.5">
            <Typography
              variant="caption"
              className="text-[10px] font-bold uppercase text-primary"
              as="span"
            >
              {primaryTag}
            </Typography>
          </span>
          {secondaryTag ? (
            <span className="rounded-full bg-slate-100 px-2 py-0.5">
              <Typography
                variant="caption"
                className="text-[10px] font-bold uppercase text-slate-600"
                as="span"
              >
                {secondaryTag}
              </Typography>
            </span>
          ) : null}
        </div>
        <Typography
          variant="headline4"
          className="text-lg font-bold text-cta-dark"
          as="h3"
        >
          {title}
        </Typography>
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-slate-700">{roomLabel}</span>
          <span className="mx-2 text-slate-300">·</span>
          {designerName}
        </p>
      </div>

      <div className="flex shrink-0 flex-col justify-center gap-2 sm:w-36">
        <Button
          variant="primary"
          size="sm"
          className="w-full rounded-lg text-xs"
          asChild
        >
          <Link href={href}>View</Link>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          type="button"
          className="w-full rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-700"
          onClick={share}
        >
          <Icon icon={Share2} iconVariant="lucide" size="sm" />
          Share
        </Button>
      </div>
    </article>
  );
}

SavedInspirationsListRow.displayName = "SavedInspirationsListRow";

export { SavedInspirationsListRow };

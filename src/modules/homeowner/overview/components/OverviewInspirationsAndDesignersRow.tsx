"use client";

import * as React from "react";

import { Heart, Search, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  HOMEOWNER_OVERVIEW_INSPIRATIONS,
  HOMEOWNER_SAVED_DESIGNERS_PREVIEW,
} from "@/mocks/homeowner-overview";

import { Avatar } from "@/components/shared/avatar/avatar";
import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

function OverviewInspirationsAndDesignersRow() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <section className="lg:col-span-2">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Typography
              variant="overline"
              color="muted"
              className="tracking-widest text-muted-foreground"
              as="p"
            >
              Curated Boards
            </Typography>
            <Typography
              variant="headline4"
              color="default"
              className="mt-1 text-foreground"
              as="h2"
            >
              Saved Inspirations
            </Typography>
          </div>
          <Link
            href="/homeowner/saved-inspirations"
            className="text-sm font-bold uppercase tracking-wide text-primary transition-colors hover:text-primary/80"
          >
            View Gallery
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {HOMEOWNER_OVERVIEW_INSPIRATIONS.map((img) => (
            <Link
              key={img.id}
              href="/homeowner/saved-inspirations"
              className="group relative aspect-square overflow-hidden rounded-xl bg-muted"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(min-width: 1024px) 200px, 25vw"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20">
                <Icon
                  icon={Search}
                  iconVariant="lucide"
                  size="md"
                  className="text-white opacity-0 transition-opacity group-hover:opacity-100"
                />
              </div>
            </Link>
          ))}
          <Link
            href="/inspiration"
            className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon
                icon={Plus}
                iconVariant="lucide"
                size="md"
                className="text-primary"
              />
            </span>
            <span className="text-xs font-bold uppercase tracking-wide">
              Add New
            </span>
          </Link>
        </div>
      </section>

      <section className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <Typography
          variant="headline4"
          color="default"
          className="text-foreground"
          as="h2"
        >
          Saved Designers
        </Typography>
        <ul className="mt-6 flex flex-col gap-4">
          {HOMEOWNER_SAVED_DESIGNERS_PREVIEW.map((d) => (
            <li key={d.id}>
              <Link
                href="/homeowner/saved-designers"
                className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-muted"
              >
                <Avatar
                  src={d.avatar}
                  alt=""
                  fallback={d.name.slice(0, 2)}
                  className="size-10"
                />
                <div className="min-w-0 flex-1">
                  <Typography
                    variant="bodySmallBold"
                    className="text-foreground"
                    as="p"
                  >
                    {d.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="muted"
                    className="line-clamp-2"
                    as="p"
                  >
                    {d.style}
                  </Typography>
                </div>
                <Icon
                  icon={Heart}
                  iconVariant="lucide"
                  size="sm"
                  className="shrink-0 text-primary"
                />
              </Link>
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          size="md"
          className="mt-4 w-full rounded-full"
          asChild
        >
          <Link href="/homeowner/saved-designers">Manage Shortlist</Link>
        </Button>
      </section>
    </div>
  );
}

OverviewInspirationsAndDesignersRow.displayName =
  "OverviewInspirationsAndDesignersRow";

export { OverviewInspirationsAndDesignersRow };

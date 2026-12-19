"use client";

import * as React from "react";

import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { HOMEOWNER_ACTIVE_PROJECT } from "@/mocks/homeowner-overview";

import { Typography } from "@/components/ui";

type OverviewActiveProjectSectionProps = {
  className?: string;
};

function OverviewActiveProjectSection({
  className,
}: OverviewActiveProjectSectionProps) {
  return (
    <section
      className={cn(
        "flex flex-col gap-8 overflow-hidden rounded-xl border border-border bg-card p-8 shadow-sm lg:col-span-8",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 space-y-2">
          <Typography
            variant="overline"
            color="primary"
            className="text-xs font-bold uppercase tracking-widest text-primary"
            as="p"
          >
            {HOMEOWNER_ACTIVE_PROJECT.eyebrow}
          </Typography>
          <Typography
            variant="headline4"
            as="h2"
            className="text-3xl font-bold leading-9 text-foreground"
          >
            {HOMEOWNER_ACTIVE_PROJECT.title}
          </Typography>
        </div>
        <span className="shrink-0 rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-foreground">
          {HOMEOWNER_ACTIVE_PROJECT.statusLabel}
        </span>
      </div>

      <div className="relative h-60 w-full min-h-48 overflow-hidden rounded-xl bg-muted lg:h-64">
        <Image
          src={HOMEOWNER_ACTIVE_PROJECT.heroImage}
          alt=""
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 58vw, 100vw"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-3 p-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Typography variant="bodySmall" className="text-white/90" as="p">
              {HOMEOWNER_ACTIVE_PROJECT.phaseLabel}
            </Typography>
            <Typography
              variant="body"
              as="p"
              className="text-balance text-lg font-bold text-white sm:text-xl"
            >
              {HOMEOWNER_ACTIVE_PROJECT.phaseName}
            </Typography>
          </div>
          <Link
            href="/homeowner/consultation"
            className="shrink-0 rounded-lg bg-card px-4 py-2 text-center text-sm font-bold text-primary shadow-lg transition-opacity hover:opacity-95"
          >
            {HOMEOWNER_ACTIVE_PROJECT.timelineCtaLabel}
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {HOMEOWNER_ACTIVE_PROJECT.stats.map((s) => (
          <div key={s.label} className="rounded-lg bg-background p-4">
            <Typography
              variant="caption"
              as="p"
              className="uppercase tracking-wide text-muted-foreground"
            >
              {s.label}
            </Typography>
            <Typography
              variant="subtitle1"
              as="p"
              className="mt-1 font-bold leading-7 text-foreground"
            >
              {s.value}
            </Typography>
          </div>
        ))}
      </div>
    </section>
  );
}

OverviewActiveProjectSection.displayName = "OverviewActiveProjectSection";

export { OverviewActiveProjectSection };

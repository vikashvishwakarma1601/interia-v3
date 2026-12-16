"use client";

import * as React from "react";

import { ArrowRight, Star } from "@phosphor-icons/react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography, buttonVariants } from "@/components/ui";

interface FeaturedEditorialCardProps {
  badge: string;
  title: string;
  description: string;
  imageUrl: string;
  href: string;
  readLabel?: string;
  className?: string;
}

function FeaturedEditorialCard({
  badge,
  title,
  description,
  imageUrl,
  href,
  readLabel = "Read Full Article",
  className,
}: FeaturedEditorialCardProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-3xl bg-slate-900 shadow-2xl",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        aria-hidden
      >
        <img
          src={imageUrl}
          alt=""
          className="absolute inset-0 size-full max-h-none min-h-full min-w-full object-cover"
          style={{ objectPosition: "center top" }}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/30 to-transparent"
        aria-hidden
      />
      <div className="relative flex min-h-96 flex-col justify-end px-12 pb-12 pt-24 md:pt-28">
        <div className="mb-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/90 px-3 py-1">
            <Icon
              icon={Star}
              size="sm"
              color="inherit"
              className="text-white"
              weight="fill"
            />
            <Typography
              variant="caption"
              color="inherit"
              className="text-xs font-bold uppercase tracking-widest text-white"
              as="span"
            >
              {badge}
            </Typography>
          </div>
        </div>
        <div className="mb-4 max-w-2xl">
          <Typography
            variant="headline1"
            color="inherit"
            className="text-balance text-4xl font-extrabold leading-12 text-white md:text-5xl md:leading-12"
            as="h2"
          >
            {title}
          </Typography>
        </div>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Typography
            variant="subtitle1"
            color="inherit"
            className="max-w-xl text-lg leading-7 text-slate-200"
            as="p"
          >
            {description}
          </Typography>
          <Link
            href={href}
            className={cn(
              buttonVariants({ variant: "ghost", size: "lg" }),
              "inline-flex shrink-0 gap-2 border-0 bg-white text-base text-slate-900 shadow-none hover:bg-white/95 hover:text-slate-900",
            )}
          >
            {readLabel}
            <Icon
              icon={ArrowRight}
              size="sm"
              color="inherit"
              className="text-slate-900"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

FeaturedEditorialCard.displayName = "FeaturedEditorialCard";

export { FeaturedEditorialCard };
export type { FeaturedEditorialCardProps };

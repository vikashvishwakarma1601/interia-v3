"use client";

import * as React from "react";

import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Typography } from "@/components/ui";
import { buttonVariants } from "@/components/ui/button/button";

interface HeroCopy {
  badge: string;
  titleLines: string[];
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  overlayLine1: string;
  overlayLine2: string;
}

interface HeroSectionProps {
  hero: HeroCopy;
  workspaceImageSrc: string;
  id?: string;
}

function HeroSection({
  hero,
  workspaceImageSrc,
  id = "how-it-works-hero",
}: HeroSectionProps) {
  return (
    <section
      id={id}
      className="w-full scroll-mt-28 px-4 py-12 sm:px-6 lg:flex lg:max-w-7xl lg:items-start lg:justify-between lg:gap-12 lg:px-8 lg:py-12 xl:mx-auto xl:px-20"
    >
      <div className="relative flex max-w-xl flex-1 flex-col gap-6 pb-10 lg:pb-0">
        <div className="inline-flex w-fit rounded-full bg-primary/10 px-3 py-1">
          <Typography
            variant="caption"
            color="primary"
            className="font-semibold uppercase tracking-wide"
            as="span"
          >
            {hero.badge}
          </Typography>
        </div>
        <Typography
          as="h1"
          variant="headline1"
          className="text-balance font-extralight tracking-tight text-slate-900 md:text-6xl md:leading-none md:tracking-tighter"
        >
          {hero.titleLines.map((line, i) => (
            <React.Fragment key={`${line}-${i}`}>
              {i > 0 ? <br /> : null}
              {line}
            </React.Fragment>
          ))}
        </Typography>
        <Typography
          as="p"
          variant="subtitle1"
          color="muted"
          className="max-w-lg font-extralight text-slate-600 md:text-lg md:leading-8"
        >
          {hero.description}
        </Typography>
        <div className="flex flex-wrap gap-4">
          <Link
            href={hero.primaryCta.href}
            className={cn(buttonVariants({ variant: "primary", size: "md" }))}
          >
            {hero.primaryCta.label}
          </Link>
          <Link
            href={hero.secondaryCta.href}
            className={cn(buttonVariants({ variant: "outline", size: "md" }))}
          >
            {hero.secondaryCta.label}
          </Link>
        </div>
      </div>

      <div className="relative mt-4 w-full max-w-xl flex-1 lg:mt-0">
        <div className="relative aspect-square overflow-hidden rounded-xl shadow-2xl lg:aspect-auto lg:h-96 lg:w-full">
          <Image
            src={workspaceImageSrc}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 552px, 100vw"
            priority
          />
        </div>
        <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/20 bg-white/90 p-6 shadow-xl backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              <span className="inline-flex size-10 rounded-full border-2 border-white bg-slate-300" />
              <span className="inline-flex size-10 rounded-full border-2 border-white bg-slate-400" />
              <span className="inline-flex size-10 rounded-full border-2 border-white bg-slate-500" />
            </div>
            <Typography
              variant="bodySmall"
              className="font-extralight text-slate-800"
            >
              {hero.overlayLine1}
              <br />
              {hero.overlayLine2}
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
}

HeroSection.displayName = "HeroSection";

export { HeroSection };
export type { HeroSectionProps };

import * as React from "react";

import Image from "next/image";
import Link from "next/link";

import { HomepageTrustStrip } from "@/modules/homepage/components/homepage-trust-strip/HomepageTrustStrip";
import {
  HOMEPAGE_HERO,
  HOMEPAGE_SECTION_IDS,
  HOMEPAGE_TRUST_STRIP,
} from "@/modules/homepage/data/HomepageConstants";

import { Typography } from "@/components/ui";

function HeroSection() {
  const { badge, titleLines, description, primaryCta, secondaryCta, collage } =
    HOMEPAGE_HERO;

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.hero}
      className="scroll-mt-28 px-6 pb-16 pt-12 lg:px-12 lg:pb-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex max-w-xl flex-1 flex-col gap-6">
          <div className="w-fit rounded-full bg-atelier-badge/15 px-4 py-1">
            <Typography
              as="span"
              variant="caption"
              className="font-semibold uppercase tracking-widest text-atelier-badge"
            >
              {badge}
            </Typography>
          </div>
          <Typography
            as="h1"
            variant="display"
            className="text-balance text-atelier-ink"
          >
            {titleLines.map((line, i) => (
              <React.Fragment key={line}>
                {i > 0 ? <br /> : null}
                {line}
              </React.Fragment>
            ))}
          </Typography>
          <Typography
            as="p"
            variant="subtitle1"
            className="max-w-md font-normal leading-relaxed text-atelier-body"
          >
            {description}
          </Typography>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center justify-center rounded-3xl bg-atelier-accent px-8 py-4 text-base font-semibold text-white shadow-xl transition-transform hover:scale-[1.02]"
            >
              {primaryCta.label}
            </Link>
            <Link
              href={secondaryCta.href}
              className="inline-flex items-center justify-center rounded-3xl border border-atelier-border bg-atelier-surface px-8 py-4 text-base font-semibold text-atelier-ink transition-colors hover:bg-white"
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="relative flex min-h-[22rem] flex-1 flex-col gap-6 lg:min-h-[28rem]">
          <div className="relative ml-0 aspect-[4/3] w-full max-w-xl lg:absolute lg:right-0 lg:top-0 lg:aspect-auto lg:h-96 lg:w-[28rem]">
            <div className="relative h-full min-h-64 overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src={collage.mainImage}
                alt=""
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 28rem, 100vw"
              />
            </div>
          </div>
          <div className="relative -mt-8 aspect-square w-4/5 max-w-xs overflow-hidden rounded-3xl border-8 border-white shadow-xl lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-72">
            <Image
              src={collage.detailImage}
              alt=""
              fill
              className="object-cover"
              sizes="288px"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl">
        <HomepageTrustStrip items={HOMEPAGE_TRUST_STRIP} />
      </div>
    </section>
  );
}

HeroSection.displayName = "HeroSection";

export { HeroSection };

import * as React from "react";

import { ArrowRight } from "@phosphor-icons/react";
import Link from "next/link";

import { HomepageServiceEditorialTile } from "@/modules/homepage/components/homepage-service-editorial-tile/HomepageServiceEditorialTile";
import {
  HOMEPAGE_SECTION_IDS,
  HOMEPAGE_SERVICES,
} from "@/modules/homepage/data/HomepageConstants";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

function ServiceCategoriesSection() {
  const { eyebrow, title, description, cta, tiles } = HOMEPAGE_SERVICES;
  const [tall, wide, ...rest] = tiles;
  const squares = rest;

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.services}
      className="scroll-mt-28 bg-atelier-surface px-6 py-24 lg:px-12"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl flex-col gap-4">
            <Typography
              as="p"
              variant="overline"
              className="font-bold tracking-[0.1em] text-atelier-accent"
            >
              {eyebrow}
            </Typography>
            <Typography
              as="h2"
              variant="headline1"
              className="text-5xl font-extrabold tracking-tight text-atelier-ink lg:text-6xl"
            >
              {title}
            </Typography>
            <Typography
              as="p"
              variant="subtitle1"
              className="max-w-xl leading-relaxed text-atelier-body"
            >
              {description}
            </Typography>
          </div>
          <Link
            href={cta.href}
            className="inline-flex shrink-0 items-center gap-3 rounded-2xl bg-atelier-accent px-10 py-5 text-base font-bold text-white transition-opacity hover:opacity-95"
          >
            {cta.label}
            <Icon
              icon={ArrowRight}
              size="sm"
              color="inherit"
              className="text-white"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:grid-rows-2">
          <div className="lg:col-span-5 lg:row-span-2">
            <HomepageServiceEditorialTile
              variant={tall.variant}
              title={tall.title}
              badge={tall.badge}
              description={tall.description}
              imageSrc={tall.image}
              className="h-full min-h-96"
            />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-7 lg:row-span-2">
            <HomepageServiceEditorialTile
              variant={wide.variant}
              title={wide.title}
              badge={wide.badge}
              description={wide.description}
              imageSrc={wide.image}
              className="min-h-56 flex-1"
            />
            <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2">
              {squares.map((sq) => (
                <HomepageServiceEditorialTile
                  key={sq.id}
                  variant={sq.variant}
                  title={sq.title}
                  badge={sq.badge}
                  description={sq.description || undefined}
                  imageSrc={sq.image}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

ServiceCategoriesSection.displayName = "ServiceCategoriesSection";

export { ServiceCategoriesSection };

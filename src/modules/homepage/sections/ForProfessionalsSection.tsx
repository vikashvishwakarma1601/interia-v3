import { CheckCircle } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";

import {
  HOMEPAGE_PROFESSIONALS,
  HOMEPAGE_SECTION_IDS,
} from "@/modules/homepage/data/HomepageConstants";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

function ForProfessionalsSection() {
  const s = HOMEPAGE_PROFESSIONALS;

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.professionals}
      className="scroll-mt-28 bg-atelier-pro px-6 py-24 text-white lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-8">
          <Typography
            as="p"
            variant="overline"
            className="font-bold tracking-[0.1em] text-atelier-pro-muted"
          >
            {s.eyebrow}
          </Typography>
          <Typography
            as="h2"
            variant="headline1"
            className="text-balance text-4xl font-extrabold leading-tight lg:text-5xl"
          >
            {s.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Typography>
          <ul className="flex flex-col gap-6">
            {s.bullets.map((b) => (
              <li key={b.title} className="flex gap-4">
                <Icon
                  icon={CheckCircle}
                  size="lg"
                  color="success"
                  className="mt-0.5 shrink-0 text-emerald-400"
                />
                <div>
                  <Typography as="p" variant="bodyBold" className="text-white">
                    {b.title}
                  </Typography>
                  <Typography
                    as="p"
                    variant="bodySmall"
                    className="mt-1 text-white/70"
                  >
                    {b.body}
                  </Typography>
                </div>
              </li>
            ))}
          </ul>
          <Link
            href={s.cta.href}
            className="inline-flex w-fit items-center justify-center rounded-2xl bg-atelier-accent px-8 py-4 text-base font-semibold text-white transition-opacity hover:opacity-95"
          >
            {s.cta.label}
          </Link>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <Typography as="p" variant="body" className="text-white/90">
              {s.quote.text}
            </Typography>
            <div className="mt-4 flex items-center gap-3">
              <div className="relative size-12 overflow-hidden rounded-full bg-atelier-accent">
                <Image
                  src={s.quote.avatar}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <Typography
                  as="p"
                  variant="bodySmallBold"
                  className="text-white"
                >
                  {s.quote.firm}
                </Typography>
                <Typography as="p" variant="caption" className="text-white/60">
                  {s.quote.meta}
                </Typography>
              </div>
            </div>
          </div>
        </div>

        <div className="relative min-h-80 overflow-hidden rounded-3xl lg:min-h-[32rem]">
          <Image
            src={s.image}
            alt=""
            fill
            className="object-cover opacity-60"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-atelier-pro via-atelier-pro/40 to-transparent"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}

ForProfessionalsSection.displayName = "ForProfessionalsSection";

export { ForProfessionalsSection };

import Image from "next/image";

import {
  HOMEPAGE_SECTION_IDS,
  HOMEPAGE_SOCIAL_STATS,
  HOMEPAGE_TESTIMONIALS,
} from "@/modules/homepage/data/HomepageConstants";

import { Typography } from "@/components/ui";

function SocialProofSection() {
  const { homeowner, professional } = HOMEPAGE_TESTIMONIALS;

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.social}
      className="scroll-mt-28 bg-atelier-surface px-6 py-24 lg:px-12"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <div className="grid grid-cols-2 gap-8 border-y border-atelier-border py-10 md:grid-cols-4">
          {HOMEPAGE_SOCIAL_STATS.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-1 text-center md:text-left"
            >
              <Typography
                as="p"
                variant="headline2"
                className="font-bold tracking-tight text-atelier-ink"
              >
                {row.value}
              </Typography>
              <Typography
                as="p"
                variant="caption"
                className="uppercase text-atelier-body"
              >
                {row.label}
              </Typography>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <article className="flex flex-col gap-6 rounded-3xl border border-atelier-border bg-white p-8 shadow-sm">
            <Typography
              as="p"
              variant="body"
              className="leading-relaxed text-atelier-ink"
            >
              {homeowner.quote}
            </Typography>
            <div className="flex items-center gap-4">
              <div className="relative size-14 overflow-hidden rounded-full">
                <Image
                  src={homeowner.avatar}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div>
                <Typography as="p" variant="bodyBold">
                  {homeowner.name}
                </Typography>
                <Typography
                  as="p"
                  variant="bodySmall"
                  className="text-atelier-body"
                >
                  {homeowner.role}
                </Typography>
              </div>
            </div>
          </article>

          <article className="flex flex-col gap-6 rounded-3xl border border-emerald-200/50 bg-emerald-50/40 p-8 shadow-sm">
            <Typography
              as="p"
              variant="caption"
              className="font-bold uppercase tracking-widest text-emerald-800"
            >
              {professional.badge}
            </Typography>
            <Typography
              as="p"
              variant="body"
              className="leading-relaxed text-atelier-ink"
            >
              {professional.quote}
            </Typography>
            <div className="flex items-center gap-4">
              <div className="relative size-14 overflow-hidden rounded-full">
                <Image
                  src={professional.avatar}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div>
                <Typography as="p" variant="bodyBold">
                  {professional.name}
                </Typography>
                <Typography
                  as="p"
                  variant="bodySmall"
                  className="text-atelier-body"
                >
                  {professional.role}
                </Typography>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

SocialProofSection.displayName = "SocialProofSection";

export { SocialProofSection };

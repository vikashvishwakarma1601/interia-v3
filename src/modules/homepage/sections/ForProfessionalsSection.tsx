import Image from "next/image";

import {
  HOMEPAGE_HERO,
  HOMEPAGE_PROFESSIONALS,
  HOMEPAGE_SECTION_IDS,
} from "@/modules/homepage/constants";

import { Reveal } from "@/components/shared/motion/Reveal";
import { SplitLink } from "@/components/shared/split-link/SplitLink";

function ForProfessionalsSection() {
  const s = HOMEPAGE_PROFESSIONALS;

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.professionals}
      className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-12 lg:py-32"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-16">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="inline-flex rounded-full border border-border px-5 py-[9px] text-[0.8125rem] font-medium tracking-[0.04em] uppercase">
              {s.eyebrow}
            </p>
          </Reveal>
          <Reveal className="lg:col-span-8" delayMs={80}>
            <h2 className="font-display text-[2.5rem] leading-[0.95] font-normal tracking-[-0.02em] md:text-[3.5rem] lg:text-[4.5rem]">
              {s.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="relative min-h-80 overflow-hidden rounded-[28px] md:min-h-[32rem]">
            <Image
              src={s.image}
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </Reveal>
          <Reveal
            className="relative min-h-80 overflow-hidden rounded-[28px] md:min-h-[32rem]"
            delayMs={100}
          >
            <Image
              src={HOMEPAGE_HERO.collage.detailImage}
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </Reveal>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-7">
            {s.bullets.map((bullet) => (
              <div key={bullet.title} className="border-t border-border pt-6">
                <h3 className="font-sans text-[1.25rem] font-semibold tracking-[-0.02em]">
                  {bullet.title}
                </h3>
                <p className="mt-2 max-w-xl text-base leading-[1.6] text-muted-foreground">
                  {bullet.body}
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-start gap-8 lg:col-span-5">
            <SplitLink href={s.cta.href} label={s.cta.label} />
            <figure className="rounded-[28px] bg-card p-8">
              <blockquote className="font-display text-[1.5rem] leading-[1.25] tracking-[-0.02em]">
                {s.quote.text}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <span className="relative size-12 overflow-hidden rounded-full">
                  <Image
                    src={s.quote.avatar}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </span>
                <span>
                  <span className="block text-sm font-semibold">
                    {s.quote.firm}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {s.quote.meta}
                  </span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

ForProfessionalsSection.displayName = "ForProfessionalsSection";

export { ForProfessionalsSection };

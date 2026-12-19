import Image from "next/image";
import Link from "next/link";

import { HOMEPAGE_SERVICES } from "@/modules/homepage/constants";

import { ArrowSlide } from "@/components/shared/arrow-slide/ArrowSlide";
import { Reveal } from "@/components/shared/motion/Reveal";
import { SplitLink } from "@/components/shared/split-link/SplitLink";

interface ServiceCategoriesSectionProps {
  titleAs?: "h1" | "h2";
  ctaHref?: string;
  cardHref?: string;
}

function ServiceCategoriesSection({
  titleAs = "h2",
  ctaHref,
  cardHref,
}: ServiceCategoriesSectionProps) {
  const { eyebrow, title, description, cta, tiles } = HOMEPAGE_SERVICES;
  const TitleTag = titleAs;
  const buttonHref = ctaHref ?? cta.href;
  const tileHref = cardHref ?? cta.href;

  return (
    <section className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-12 lg:py-32">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="inline-flex rounded-full border border-border px-5 py-[9px] text-[0.8125rem] font-medium tracking-[0.04em] text-foreground uppercase">
              {eyebrow}
            </p>
            <TitleTag className="font-display mt-6 text-[2.5rem] leading-[0.95] font-normal tracking-[-0.02em] text-foreground md:text-[3.5rem] lg:text-[4.5rem]">
              {title}
            </TitleTag>
            <p className="mt-5 max-w-xl text-base leading-[1.6] text-muted-foreground">
              {description}
            </p>
          </Reveal>
          <SplitLink href={buttonHref} label={cta.label} />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {tiles.map((tile, index) => (
            <Reveal key={tile.id} delayMs={index * 80}>
              <Link
                href={tileHref}
                aria-label={tile.title}
                className="swap-trigger group/card flex flex-col rounded-[28px] border border-border bg-card p-2"
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-[20px]">
                  <Image
                    src={tile.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 ease-decore group-hover/card:scale-[1.045]"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 px-3 pt-4 pb-2">
                  <div className="flex min-w-0 flex-wrap items-center gap-3">
                    <h3 className="font-sans text-[1.5rem] leading-none font-semibold tracking-[-0.02em] text-foreground">
                      {tile.title}
                    </h3>
                    <span
                      className="hidden h-5 w-px bg-border sm:block"
                      aria-hidden
                    />
                    <p className="text-[0.8125rem] tracking-[0.04em] text-muted-foreground uppercase">
                      {tile.badge}
                    </p>
                  </div>
                  <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors duration-500 ease-decore group-hover/card:border-primary group-hover/card:bg-primary group-hover/card:text-primary-foreground">
                    <ArrowSlide />
                  </span>
                </div>
                {tile.description ? (
                  <p className="px-3 pt-1 pb-3 text-sm leading-[1.6] text-muted-foreground">
                    {tile.description}
                  </p>
                ) : null}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

ServiceCategoriesSection.displayName = "ServiceCategoriesSection";

export { ServiceCategoriesSection };

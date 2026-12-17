import Image from "next/image";

import { HeroInquiry } from "@/modules/homepage/components/hero-inquiry/HeroInquiry";
import {
  HOMEPAGE_HERO,
  HOMEPAGE_SECTION_IDS,
} from "@/modules/homepage/data/HomepageConstants";

function HeroSection() {
  const { badge, titleLines, description, collage } = HOMEPAGE_HERO;

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.hero}
      className="scroll-mt-24 px-3 pb-8 pt-2 sm:px-4 lg:px-6"
    >
      <div className="relative mx-auto min-h-[78vh] overflow-hidden rounded-[28px] bg-primary md:min-h-[86vh] md:rounded-[32px]">
        <Image
          src={collage.mainImage}
          alt=""
          fill
          priority
          className="hero-still object-cover object-[center_40%]"
          sizes="100vw"
        />
        <div className="hero-image-grade absolute inset-0" aria-hidden />
        <div
          className="hero-mat pointer-events-none absolute inset-3 rounded-[20px] border border-primary-foreground/25 md:inset-5 md:rounded-[22px]"
          aria-hidden
        />

        <div className="relative z-10 flex min-h-[78vh] flex-col items-center justify-center px-6 py-24 text-center text-primary-foreground sm:px-8 md:min-h-[86vh] md:py-28">
          <p
            className="hero-fade text-[0.6875rem] font-medium tracking-[0.32em] uppercase"
            style={{ animationDelay: "360ms" }}
          >
            {badge}
          </p>
          <span
            className="hero-rule mt-5"
            style={{ animationDelay: "620ms" }}
            aria-hidden
          />
          <h1 className="hero-copy font-display mt-6 text-[2.75rem] leading-[0.96] font-normal tracking-[-0.025em] text-primary-foreground sm:text-[3.4rem] md:mt-7 md:text-[4.25rem] lg:text-[5.15rem] lg:leading-[0.94] xl:text-[5.75rem]">
            {titleLines.map((line, i) => {
              const isLast = i === titleLines.length - 1;
              return (
                <span key={line} className="hero-line block">
                  <span
                    className={isLast ? "block italic" : "block"}
                    style={{ animationDelay: `${780 + i * 160}ms` }}
                  >
                    {line}
                  </span>
                </span>
              );
            })}
          </h1>
          <p
            className="hero-copy hero-fade mt-6 max-w-lg text-[0.9375rem] leading-[1.7] text-primary-foreground md:text-base"
            style={{ animationDelay: "1380ms" }}
          >
            {description}
          </p>
          <HeroInquiry />
        </div>
      </div>
    </section>
  );
}

HeroSection.displayName = "HeroSection";

export { HeroSection };

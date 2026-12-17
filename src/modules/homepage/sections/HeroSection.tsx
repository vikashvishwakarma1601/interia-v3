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
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-primary/25 via-primary/10 to-primary/50"
          aria-hidden
        />

        <div className="relative z-10 flex min-h-[78vh] flex-col items-center justify-center px-4 py-24 text-center text-primary-foreground sm:px-6 md:min-h-[86vh] md:py-28">
          <p
            className="motion-rise rounded-full border border-primary-foreground/25 px-5 py-[9px] text-[0.8125rem] font-medium tracking-[0.04em] uppercase"
            style={{ animationDelay: "80ms" }}
          >
            {badge}
          </p>
          <h1 className="font-display mt-7 text-[2.5rem] leading-[0.95] font-normal tracking-[-0.02em] sm:text-[3.15rem] md:mt-8 md:text-[4rem] lg:text-[5rem] lg:leading-[0.92] xl:text-[5.75rem]">
            {titleLines.map((line, i) => (
              <span
                key={line}
                className="motion-rise block"
                style={{ animationDelay: `${180 + i * 90}ms` }}
              >
                <span className="hero-vision-line block">{line}</span>
              </span>
            ))}
          </h1>
          <p
            className="motion-rise mt-5 max-w-md text-base leading-[1.6] text-primary-foreground/85 md:text-[1.0625rem]"
            style={{ animationDelay: "520ms" }}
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

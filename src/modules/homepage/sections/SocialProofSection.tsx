import Image from "next/image";

import {
  HOMEPAGE_SECTION_IDS,
  HOMEPAGE_SOCIAL_STATS,
  HOMEPAGE_TESTIMONIALS,
} from "@/modules/homepage/constants";

import { Reveal } from "@/components/shared/motion/Reveal";

function SocialProofSection() {
  const quotes = [
    HOMEPAGE_TESTIMONIALS.homeowner,
    HOMEPAGE_TESTIMONIALS.professional,
  ];

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.social}
      className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-12 lg:py-32"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-16">
        <div className="grid grid-cols-2 gap-8 border-y border-border py-10 md:grid-cols-4">
          {HOMEPAGE_SOCIAL_STATS.map((row) => (
            <div key={row.label} className="flex flex-col gap-2">
              <p className="font-display text-[2rem] leading-none tracking-[-0.02em] md:text-[2.75rem]">
                {row.value}
              </p>
              <p className="text-[0.6875rem] font-medium tracking-[0.04em] text-muted-foreground uppercase">
                {row.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {quotes.map((quote, index) => (
            <Reveal key={quote.name} delayMs={index * 90}>
              <article className="flex h-full flex-col justify-between gap-10 rounded-[28px] bg-card p-8 md:p-10">
                {"badge" in quote && quote.badge ? (
                  <p className="text-[0.6875rem] font-medium tracking-[0.04em] text-muted-foreground uppercase">
                    {quote.badge}
                  </p>
                ) : null}
                <blockquote className="font-display text-[1.65rem] leading-[1.2] tracking-[-0.02em] md:text-[2rem]">
                  {quote.quote}
                </blockquote>
                <footer className="flex items-center gap-4">
                  <span className="relative size-14 overflow-hidden rounded-full">
                    <Image
                      src={quote.avatar}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">
                      {quote.name}
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      {quote.role}
                    </span>
                  </span>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

SocialProofSection.displayName = "SocialProofSection";

export { SocialProofSection };

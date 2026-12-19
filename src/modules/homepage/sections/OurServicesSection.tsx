import {
  HOMEPAGE_SECTION_IDS,
  HOMEPAGE_SERVICES,
} from "@/modules/homepage/constants";

import { Reveal } from "@/components/shared/motion/Reveal";
import { SplitLink } from "@/components/shared/split-link/SplitLink";

function ServiceMark({ id }: { id: string }) {
  const stroke = {
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };

  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20 text-foreground" aria-hidden>
      {id === "architecture" ? (
        <>
          <circle cx="40" cy="40" r="18" {...stroke} />
          <path d="M40 22v36M22 40h36" {...stroke} />
        </>
      ) : id === "landscaping" ? (
        <>
          <path d="M40 16 62 40 40 64 18 40Z" {...stroke} />
          <path d="M40 28 52 40 40 52 28 40Z" {...stroke} />
        </>
      ) : id === "kitchen" ? (
        <path d="M24 28h12l4-8 4 8h12l-8 10 4 14H28l4-14Z" {...stroke} />
      ) : (
        <>
          <rect x="22" y="22" width="36" height="36" {...stroke} />
          <path d="M22 22 58 58" {...stroke} />
          <path d="M40 22v18h18" {...stroke} />
        </>
      )}
    </svg>
  );
}

function OurServicesSection() {
  const { eyebrow, title, description, cta, tiles } = HOMEPAGE_SERVICES;
  const words = title.split(" ");

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.services}
      className="scroll-mt-24 bg-background px-2.5"
    >
      <div className="flex flex-col items-center gap-16 rounded-[32px] bg-secondary px-5 py-16 sm:px-8 md:px-12 md:py-28">
        <header className="flex w-full max-w-[1600px] flex-col items-start gap-6">
          <p className="inline-flex rounded-full border border-foreground/15 px-5 py-[9px] text-[0.8125rem] font-semibold tracking-[0.04em] text-foreground uppercase">
            {eyebrow}
          </p>
          <div className="flex w-full flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="font-display flex max-w-4xl flex-wrap gap-x-[33px] text-[2.75rem] leading-[1.05] font-normal tracking-[-0.02em] text-foreground md:text-[4rem] lg:text-[5rem]">
              {words.map((word, index) => (
                <Reveal key={word} delayMs={index * 80}>
                  <span className="block">{word}</span>
                </Reveal>
              ))}
            </h2>
            <SplitLink href={cta.href} label={cta.label} />
          </div>
          <p className="max-w-xl text-base leading-[1.6] text-foreground/75">
            {description}
          </p>
        </header>

        <div className="flex w-full max-w-[1600px] flex-col">
          {tiles.map((tile, index) => (
            <article
              key={tile.id}
              className="sticky top-32 flex min-h-[308px] w-full flex-col gap-8 border-t border-foreground/15 bg-secondary py-10 md:flex-row md:items-center md:gap-12"
              style={{ zIndex: index + 1 }}
            >
              <Reveal className="md:flex-1">
                <p className="font-display text-[2.5rem] leading-none font-normal tracking-[-0.02em] md:text-[4rem]">
                  {String(index + 1).padStart(2, "0")}
                </p>
              </Reveal>
              <div className="flex w-full shrink-0 flex-col items-start gap-6 md:w-[340px]">
                <ServiceMark id={tile.id} />
                <Reveal>
                  <h3 className="font-sans text-[1.5rem] leading-none font-semibold tracking-[-0.02em]">
                    {tile.title}
                  </h3>
                </Reveal>
                {tile.description ? (
                  <p className="text-base leading-[1.6] text-foreground/75">
                    {tile.description}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col items-start gap-2.5 md:min-w-96 md:items-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 px-5 py-[9px] text-[0.6875rem] font-semibold tracking-[0.04em] text-foreground">
                  <span
                    className="size-1 rounded-full bg-foreground"
                    aria-hidden
                  />
                  {tile.badge}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

OurServicesSection.displayName = "OurServicesSection";

export { OurServicesSection };

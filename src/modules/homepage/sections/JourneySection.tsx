import {
  HOMEPAGE_JOURNEY,
  HOMEPAGE_SECTION_IDS,
} from "@/modules/homepage/data/HomepageConstants";

import { Reveal } from "@/components/shared/motion/Reveal";

function JourneySection() {
  const { title, subtitle, steps } = HOMEPAGE_JOURNEY;

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.journey}
      className="scroll-mt-24 px-4 py-24 sm:px-6 lg:px-12 lg:py-32"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-16">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-[2.5rem] leading-[0.95] font-normal tracking-[-0.02em] md:text-[3.5rem] lg:text-[4.5rem]">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-[1.6] text-muted-foreground">
            {subtitle}
          </p>
        </Reveal>

        <ol>
          {steps.map((step, index) => (
            <Reveal key={step.id} delayMs={index * 70}>
              <li className="grid grid-cols-[auto_1fr] items-start gap-6 border-t border-border py-8 md:grid-cols-[4.5rem_1fr] md:gap-10">
                <span className="font-display flex size-12 items-center justify-center rounded-full border border-border text-[1.125rem] tracking-[-0.02em]">
                  {step.id.padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-sans text-[1.5rem] leading-none font-semibold tracking-[-0.02em] md:text-[1.75rem]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-[1.6] text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

JourneySection.displayName = "JourneySection";

export { JourneySection };

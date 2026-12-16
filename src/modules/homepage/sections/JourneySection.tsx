import {
  ChatCircle,
  ClipboardText,
  PaperPlaneTilt,
  ShieldCheck,
} from "@phosphor-icons/react";

import {
  HOMEPAGE_JOURNEY,
  HOMEPAGE_SECTION_IDS,
} from "@/modules/homepage/data/HomepageConstants";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

const STEP_ICONS = [
  ClipboardText,
  PaperPlaneTilt,
  ChatCircle,
  ShieldCheck,
] as const;

function JourneySection() {
  const { title, subtitle, steps } = HOMEPAGE_JOURNEY;

  return (
    <section
      id={HOMEPAGE_SECTION_IDS.journey}
      className="scroll-mt-28 px-6 py-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <Typography
            as="h2"
            variant="headline1"
            className="text-balance text-4xl font-bold tracking-tight text-atelier-ink lg:text-5xl"
          >
            {title}
          </Typography>
          <Typography
            as="p"
            variant="subtitle1"
            className="mt-4 text-atelier-body"
          >
            {subtitle}
          </Typography>
        </div>

        <div className="relative grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div
            className="pointer-events-none absolute left-0 right-0 top-10 hidden h-px bg-atelier-border lg:block"
            aria-hidden
          />
          {steps.map((step, i) => {
            const Ico = STEP_ICONS[i] ?? ClipboardText;
            return (
              <div
                key={step.id}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 mb-6 flex size-16 items-center justify-center rounded-full bg-atelier-surface shadow-lg ring-4 ring-atelier-warm">
                  <Icon
                    icon={Ico}
                    size="lg"
                    color="primary"
                    className="text-atelier-accent"
                  />
                </div>
                <Typography
                  as="h3"
                  variant="headline4"
                  className="mb-3 font-semibold text-atelier-ink"
                >
                  {step.title}
                </Typography>
                <Typography
                  as="p"
                  variant="bodySmall"
                  className="max-w-xs text-atelier-body"
                >
                  {step.body}
                </Typography>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

JourneySection.displayName = "JourneySection";

export { JourneySection };

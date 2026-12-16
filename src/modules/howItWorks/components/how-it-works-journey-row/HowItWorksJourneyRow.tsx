"use client";

import * as React from "react";

import { CheckCircle } from "@phosphor-icons/react";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface JourneyCallout {
  icon: PhosphorIcon;
  text: string;
}

interface JourneyFeatureCard {
  icon: PhosphorIcon;
  title: string;
  description: string;
}

interface HowItWorksJourneyRowProps {
  id: string;
  stepLabel: string;
  phase: string;
  title: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
  imageSide: "left" | "right";
  callout?: JourneyCallout;
  bullets?: string[];
  featureCards?: [JourneyFeatureCard, JourneyFeatureCard];
  className?: string;
}

function HowItWorksJourneyRow({
  id,
  stepLabel,
  phase,
  title,
  body,
  imageSrc,
  imageAlt,
  imageSide,
  callout,
  bullets,
  featureCards,
  className,
}: HowItWorksJourneyRowProps) {
  const media = (
    <div
      className={cn(
        "relative min-h-64 flex-1 overflow-hidden rounded-2xl shadow-2xl lg:min-h-96",
      )}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 568px, 100vw"
        priority={stepLabel === "01"}
      />
    </div>
  );

  const copy = (
    <div className="flex flex-1 flex-col gap-6 lg:max-w-xl">
      <div className="flex items-center gap-4">
        <span className="text-7xl font-bold leading-none text-primary/20">
          {stepLabel}
        </span>
        <div className="h-px w-12 shrink-0 bg-primary" aria-hidden />
        <Typography
          as="span"
          variant="overline"
          color="primary"
          className="font-normal tracking-widest"
        >
          {phase}
        </Typography>
      </div>
      <Typography
        as="h2"
        variant="headline2"
        className="text-balance font-extralight text-slate-900 md:text-4xl md:leading-10"
      >
        {title}
      </Typography>
      <Typography
        as="p"
        variant="subtitle1"
        color="muted"
        className="max-w-xl font-extralight text-slate-600 md:text-lg md:leading-8"
      >
        {body}
      </Typography>

      {callout ? (
        <div className="flex gap-4 rounded-xl border border-primary/10 bg-primary/5 p-4">
          <Icon
            icon={callout.icon}
            size="lg"
            color="primary"
            className="mt-0.5 shrink-0 text-primary"
            weight="duotone"
          />
          <Typography
            variant="bodySmall"
            className="font-extralight text-slate-900"
          >
            {callout.text}
          </Typography>
        </div>
      ) : null}

      {bullets && bullets.length > 0 ? (
        <ul className="flex flex-col gap-4">
          {bullets.map((line) => (
            <li key={line} className="flex items-start gap-3">
              <Icon
                icon={CheckCircle}
                size="sm"
                color="primary"
                weight="fill"
                className="mt-1 shrink-0"
              />
              <Typography
                variant="body"
                className="font-extralight text-slate-900"
              >
                {line}
              </Typography>
            </li>
          ))}
        </ul>
      ) : null}

      {featureCards ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {featureCards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl bg-slate-100 p-6 pt-14 text-left"
            >
              <Icon
                icon={card.icon}
                size="md"
                color="primary"
                weight="duotone"
                className="mb-3 text-primary"
              />
              <Typography
                variant="bodySmallBold"
                className="mb-1 font-extralight"
              >
                {card.title}
              </Typography>
              <Typography
                variant="caption"
                color="muted"
                className="font-extralight text-slate-500"
              >
                {card.description}
              </Typography>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );

  return (
    <section
      id={id}
      className={cn(
        "flex w-full flex-col gap-10 scroll-mt-28 lg:flex-row lg:items-center lg:gap-24",
        className,
      )}
      aria-labelledby={`${id}-heading`}
    >
      <span id={`${id}-heading`} className="sr-only">
        {phase}: {title}
      </span>
      {imageSide === "left" ? (
        <>
          {media}
          {copy}
        </>
      ) : (
        <>
          {copy}
          {media}
        </>
      )}
    </section>
  );
}

HowItWorksJourneyRow.displayName = "HowItWorksJourneyRow";

export { HowItWorksJourneyRow };
export type { HowItWorksJourneyRowProps, JourneyCallout, JourneyFeatureCard };

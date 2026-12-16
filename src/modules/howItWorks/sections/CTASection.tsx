"use client";

import * as React from "react";

import Link from "next/link";

import { cn } from "@/lib/utils";
import { ctaHomeowner, ctaProfessional } from "@/mocks/how-it-works";
import type { HowItWorksAudience } from "@/modules/howItWorks/components/how-it-works-audience-toggle/HowItWorksAudienceToggle";

import { Typography } from "@/components/ui";
import { buttonVariants } from "@/components/ui/button/button";

interface CTASectionProps {
  audience: HowItWorksAudience;
}

function CTASection({ audience }: CTASectionProps) {
  const copy = audience === "professionals" ? ctaProfessional : ctaHomeowner;

  return (
    <section
      id="how-it-works-cta"
      className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-10 sm:px-6 lg:px-8 xl:px-20"
      aria-labelledby="cta-heading"
    >
      <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-center shadow-xl sm:px-16 lg:px-32 lg:py-12">
        <div
          className="pointer-events-none absolute -right-32 -top-32 size-64 rounded-full bg-white/10"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 size-48 rounded-full bg-black/10"
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-8">
          <Typography
            id="cta-heading"
            as="h2"
            variant="headline1"
            align="center"
            className="font-extralight text-white md:text-5xl md:leading-none"
          >
            {copy.titleLines.map((line, i) => (
              <React.Fragment key={`${line}-${i}`}>
                {i > 0 ? <br /> : null}
                {line}
              </React.Fragment>
            ))}
          </Typography>
          <Typography
            variant="subtitle1"
            align="center"
            className="font-extralight text-white/90"
          >
            {copy.description}
          </Typography>
          <Link
            href={copy.button.href}
            className={cn(
              buttonVariants({ variant: "primary", size: "lg" }),
              "bg-white text-lg font-semibold text-primary shadow-xl hover:bg-white/95 hover:text-primary",
            )}
          >
            {copy.button.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

CTASection.displayName = "CTASection";

export { CTASection };

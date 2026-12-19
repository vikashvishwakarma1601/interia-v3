"use client";

import Image from "next/image";

import { DESIGNER_ONBOARDING_PANEL_IMAGE } from "@/mocks/designer-onboarding";

import { BrandLogo } from "@/components/shared/brand-logo/BrandLogo";
import { Typography } from "@/components/ui";

export function CreateAccountLeftPanel() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      <Image
        src={DESIGNER_ONBOARDING_PANEL_IMAGE}
        alt="Modern interior design"
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
        priority
      />

      <div className="relative z-10 flex flex-col gap-2 p-10 pt-12">
        <BrandLogo tone="onDark" className="h-16 w-auto" />
      </div>

      <div className="relative z-10 flex flex-col gap-4 p-10 pb-12">
        <Typography variant="headline1" color="inherit" className="text-white">
          Design the future of
          <br />
          <span className="text-primary">living spaces.</span>
        </Typography>
        <Typography
          variant="body"
          color="inherit"
          className="max-w-sm text-white/80"
        >
          Join a global community of world-class interior designers. Share your
          vision, find your clients, and transform homes.
        </Typography>
        <div className="flex items-center gap-2 pt-2">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-bold text-muted-foreground"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <Typography
            variant="bodySmall"
            color="inherit"
            className="text-white/70"
          >
            Join 10,000+ designers
          </Typography>
        </div>
      </div>
    </div>
  );
}

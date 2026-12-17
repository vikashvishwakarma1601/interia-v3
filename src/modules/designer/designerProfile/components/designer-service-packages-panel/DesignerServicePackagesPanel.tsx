"use client";

import * as React from "react";

import Image from "next/image";

import { cn } from "@/lib/utils";

import { Button, Typography } from "@/components/ui";

export interface DesignerServicePackageView {
  id: string;
  title: string;
  priceLabel: string;
  descriptionLines: string[];
  ctaLabel: string;
  variant: "default" | "featured" | "inquire";
  badge?: string;
}

interface DesignerServicePackagesPanelProps {
  packages: DesignerServicePackageView[];
  serviceAreaLines: string[];
  mapImageUrl?: string;
  className?: string;
}

const MAP_FALLBACK =
  "https://images.unsplash.com/photo-1524661135-423995f22d0f?w=800&q=80";

function DesignerServicePackagesPanel({
  packages,
  serviceAreaLines,
  mapImageUrl = MAP_FALLBACK,
  className,
}: DesignerServicePackagesPanelProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 rounded-3xl border border-primary/10 bg-card p-8",
        className,
      )}
    >
      <Typography
        variant="headline3"
        color="default"
        className="font-bold text-foreground"
        as="h2"
      >
        Service Packages
      </Typography>

      <div className="flex flex-col gap-4">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={cn(
              "relative flex flex-col gap-2 rounded-xl border p-4",
              pkg.variant === "featured"
                ? "border-2 border-primary"
                : "border border-primary/10",
            )}
          >
            {pkg.badge ? (
              <div className="absolute -top-3 right-4 rounded bg-primary px-2 py-0.5">
                <Typography
                  variant="caption"
                  color="inherit"
                  className="font-normal uppercase tracking-tight text-white"
                  as="span"
                >
                  {pkg.badge}
                </Typography>
              </div>
            ) : null}
            <div className="flex items-start justify-between gap-2">
              <Typography
                variant="bodyBold"
                color="default"
                className="font-bold text-foreground"
                as="p"
              >
                {pkg.title}
              </Typography>
              <Typography
                variant="bodyBold"
                color="primary"
                className="font-normal text-primary"
                as="p"
              >
                {pkg.priceLabel}
              </Typography>
            </div>
            <Typography
              variant="caption"
              color="muted"
              className="text-muted-foreground"
              as="div"
            >
              {pkg.descriptionLines.map((line) => (
                <p key={line} className="leading-4">
                  {line}
                </p>
              ))}
            </Typography>
            {pkg.variant === "featured" ? (
              <Button
                type="button"
                variant="primary"
                size="md"
                className="mt-1 h-10 w-full rounded-lg text-sm"
              >
                {pkg.ctaLabel}
              </Button>
            ) : (
              <Button
                type="button"
                variant="secondary"
                size="md"
                className="mt-1 h-10 w-full rounded-lg bg-primary/10 text-sm text-primary hover:bg-primary/15"
              >
                {pkg.ctaLabel}
              </Button>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 border-t border-primary/10 pt-10">
        <Typography
          variant="bodySmallBold"
          color="default"
          className="uppercase opacity-60 tracking-widest text-foreground"
          as="h3"
        >
          Service Area
        </Typography>
        <div className="relative h-40 overflow-hidden rounded-xl bg-muted">
          <Image
            src={mapImageUrl}
            alt=""
            fill
            className="object-cover opacity-80"
            sizes="(max-width: 1024px) 100vw, 400px"
          />
        </div>
        <Typography
          variant="caption"
          color="default"
          className="opacity-70 text-foreground"
          as="div"
        >
          {serviceAreaLines.map((line) => (
            <p key={line} className="leading-4">
              {line}
            </p>
          ))}
        </Typography>
      </div>
    </div>
  );
}

DesignerServicePackagesPanel.displayName = "DesignerServicePackagesPanel";

export { DesignerServicePackagesPanel };

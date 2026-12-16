"use client";

import {
  InstagramLogo,
  LinkedinLogo,
  TwitterLogo,
} from "@phosphor-icons/react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { HOMEPAGE_FOOTER } from "@/components/shared/footer/constants";
import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

interface FooterProps {
  layout?: "default" | "editorial";
}

function Footer({ layout = "default" }: FooterProps) {
  const isEditorial = layout === "editorial";

  const { brand, description, columns, copyright } = HOMEPAGE_FOOTER;

  return (
    <footer className={cn("bg-white text-atelier-ink")}>
      <div
        className={cn(
          "mx-auto grid gap-12 px-6 py-20 lg:px-12",
          isEditorial
            ? "max-w-[1440px] gap-12 lg:grid-cols-5"
            : "max-w-7xl md:grid-cols-2 lg:grid-cols-6 lg:gap-8",
        )}
      >
        <div
          className={cn(
            "flex flex-col gap-6",
            isEditorial
              ? "justify-self-stretch"
              : "md:col-span-2 lg:col-span-2",
          )}
        >
          <Typography as="p" variant="headline4" className="font-bold">
            {brand}
          </Typography>
          <Typography
            as="p"
            variant="bodySmall"
            className={cn(
              "text-atelier-body",
              isEditorial ? "max-w-[320px]" : "max-w-xs",
            )}
          >
            {description}
          </Typography>
          <div className={cn("flex gap-4", isEditorial ? "pt-2" : "pt-2")}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className={cn(
                "flex items-center justify-center rounded-full text-atelier-ink transition-colors hover:bg-atelier-warm",
                isEditorial
                  ? "size-8 bg-[#e4e2e0]"
                  : "size-10 border border-atelier-border bg-white",
              )}
              aria-label="Instagram"
            >
              <Icon icon={InstagramLogo} size="sm" color="inherit" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className={cn(
                "flex items-center justify-center rounded-full text-atelier-ink transition-colors hover:bg-atelier-warm",
                isEditorial
                  ? "size-8 bg-[#e4e2e0]"
                  : "size-10 border border-atelier-border bg-white",
              )}
              aria-label="Twitter"
            >
              <Icon icon={TwitterLogo} size="sm" color="inherit" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className={cn(
                "flex items-center justify-center rounded-full text-atelier-ink transition-colors hover:bg-atelier-warm",
                isEditorial
                  ? "size-8 bg-[#e4e2e0]"
                  : "size-10 border border-atelier-border bg-white",
              )}
              aria-label="LinkedIn"
            >
              <Icon icon={LinkedinLogo} size="sm" color="inherit" />
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-6">
            <Typography as="p" variant="bodyBold" className="text-atelier-ink">
              {col.title}
            </Typography>
            <ul className="flex flex-col gap-4">
              {col.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-atelier-body transition-colors hover:text-atelier-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-atelier-border px-6 py-10 lg:px-12">
        <Typography
          as="p"
          variant="caption"
          className={cn(
            "mx-auto text-center text-atelier-body",
            isEditorial ? "max-w-[1440px]" : "max-w-7xl",
          )}
        >
          {copyright}
        </Typography>
      </div>
    </footer>
  );
}

Footer.displayName = "Footer";

export { Footer };
export type { FooterProps, FooterColumn };

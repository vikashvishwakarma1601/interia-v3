"use client";

import {
  InstagramLogo,
  LinkedinLogo,
  TwitterLogo,
} from "@phosphor-icons/react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { BrandLogo } from "@/components/shared/brand-logo/BrandLogo";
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

const socialLinkClassName =
  "flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-500 ease-decore hover:bg-muted";

function Footer({ layout = "default" }: FooterProps) {
  const isEditorial = layout === "editorial";

  const { description, columns, copyright } = HOMEPAGE_FOOTER;

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div
        className={cn(
          "mx-auto grid gap-12 px-4 py-20 sm:px-6 lg:px-8",
          isEditorial
            ? "max-w-[1440px] lg:grid-cols-5"
            : "max-w-[1200px] md:grid-cols-2 lg:grid-cols-6 lg:gap-8",
        )}
      >
        <div
          className={cn(
            "flex flex-col gap-6",
            isEditorial ? "justify-self-stretch" : "md:col-span-2 lg:col-span-2",
          )}
        >
          <Link href="/" aria-label="Interia home" className="inline-flex w-fit">
            <BrandLogo className="h-24 w-auto sm:h-28" />
          </Link>
          <Typography
            as="p"
            variant="bodySmall"
            className={cn(
              "text-muted-foreground",
              isEditorial ? "max-w-[320px]" : "max-w-xs",
            )}
          >
            {description}
          </Typography>
          <div className="flex gap-3 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className={socialLinkClassName}
              aria-label="Instagram"
            >
              <Icon icon={InstagramLogo} size="sm" color="inherit" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className={socialLinkClassName}
              aria-label="Twitter"
            >
              <Icon icon={TwitterLogo} size="sm" color="inherit" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className={socialLinkClassName}
              aria-label="LinkedIn"
            >
              <Icon icon={LinkedinLogo} size="sm" color="inherit" />
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-5">
            <Typography
              as="p"
              variant="overline"
              className="text-foreground"
            >
              {col.title}
            </Typography>
            <ul className="flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors duration-500 ease-decore hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border px-4 py-8 sm:px-6 lg:px-8">
        <Typography
          as="p"
          variant="caption"
          className={cn(
            "mx-auto text-center text-muted-foreground",
            isEditorial ? "max-w-[1440px]" : "max-w-[1200px]",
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

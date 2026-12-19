"use client";

import * as React from "react";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import {
  PROFESSIONAL_DESKTOP_NAV,
  PROFESSIONAL_MOBILE_NAV,
  PROFESSIONAL_SIDEBAR_COPY,
  PROFESSIONAL_WORKING_MODEL_STEPS,
} from "@/modules/professional/constants";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import { ProfessionalModal } from "@/modules/professional/components/ProfessionalModal";
import { getProfessionalInitials } from "@/modules/professional/lib/formatProfessional";
import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import { isProfessionalNavActive } from "@/modules/professional/utils";
import { Button } from "@/components/ui";
import { useAuth } from "@/hooks/useAuth";

function ProfessionalSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const { profile } = useProfessional();
  const [helpOpen, setHelpOpen] = React.useState(false);

  return (
    <>
      <aside
        aria-label={PROFESSIONAL_SIDEBAR_COPY.navigationLabel}
        className="flex shrink-0 items-center justify-between gap-4 lg:sticky lg:top-6 lg:h-[calc(100dvh-3rem)] lg:w-72 lg:flex-col lg:items-stretch lg:justify-between lg:gap-0 lg:overflow-hidden lg:rounded-2xl lg:border lg:border-outline-variant/60 lg:bg-card"
      >
        <div className="flex w-full items-center justify-between gap-4 lg:hidden">
          <Link
            href="/professional"
            aria-label={PROFESSIONAL_SIDEBAR_COPY.dashboardAriaLabel}
            className="flex size-11 items-center justify-center rounded-full border border-outline-variant/60 bg-card text-sage transition-transform hover:scale-105"
          >
            <StudioMaterialIcon name="flare" className="text-[24px]" />
          </Link>

          <nav
            aria-label={PROFESSIONAL_SIDEBAR_COPY.mobileViewsLabel}
            className="flex items-center gap-1.5 overflow-x-auto rounded-full border border-outline-variant/60 bg-card px-2 py-1.5"
          >
            {PROFESSIONAL_MOBILE_NAV.map((item) => {
              const active = isProfessionalNavActive(pathname, item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  aria-label={item.label}
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-surface-container",
                  )}
                >
                  <StudioMaterialIcon
                    name={item.icon}
                    className="text-[18px]"
                  />
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden min-h-0 flex-1 flex-col lg:flex">
          <div className="border-b border-border px-5 py-5">
            <Link
              href="/professional"
              className="font-display text-[26px] leading-8 tracking-tight text-foreground"
            >
              {PROFESSIONAL_SIDEBAR_COPY.brand}
            </Link>
            <span className="mt-0.5 block font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
              {PROFESSIONAL_SIDEBAR_COPY.brandSubtitle}
            </span>
          </div>

          <nav
            aria-label={PROFESSIONAL_SIDEBAR_COPY.desktopViewsLabel}
            className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-3"
          >
            {PROFESSIONAL_DESKTOP_NAV.map((item) => {
              const active = isProfessionalNavActive(pathname, item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-9 items-center gap-2.5 rounded-[14px] px-3 py-2 font-sans text-sm leading-5 transition-colors duration-150",
                    active
                      ? "bg-muted font-semibold text-foreground"
                      : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )}
                >
                  <StudioMaterialIcon
                    name={item.icon}
                    className="text-[18px] text-current"
                  />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden flex-col gap-2 border-t border-border px-3 py-4 lg:flex">
          <Button
            variant="plain"
            type="button"
            onClick={() => setHelpOpen(true)}
            className="flex min-h-9 items-center gap-2.5 rounded-[14px] px-3 py-2 font-sans text-sm leading-5 text-muted-foreground transition-colors duration-150 hover:bg-muted/60 hover:text-foreground"
          >
            <StudioMaterialIcon name="help_outline" className="text-[18px]" />
            {PROFESSIONAL_SIDEBAR_COPY.help}
          </Button>
          <Button
            variant="plain"
            type="button"
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="flex min-h-9 items-center gap-2.5 rounded-[14px] px-3 py-2 font-sans text-sm leading-5 text-muted-foreground transition-colors duration-150 hover:bg-muted/60 hover:text-foreground"
          >
            <StudioMaterialIcon name="logout" className="text-[18px]" />
            {PROFESSIONAL_SIDEBAR_COPY.logout}
          </Button>

          <Link
            href="/professional/settings"
            aria-label={PROFESSIONAL_SIDEBAR_COPY.profileAriaLabel}
            className="mt-1 flex items-center gap-3 rounded-[14px] px-2 py-1.5 hover:bg-muted/60"
          >
            <div className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary font-sans text-xs font-semibold tracking-[0.05em] text-primary-foreground">
              {profile.avatarSrc ? (
                <Image
                  src={profile.avatarSrc}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="36px"
                />
              ) : (
                getProfessionalInitials(profile.studioName)
              )}
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="truncate font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
                {profile.studioName}
              </span>
              <span className="truncate font-sans text-[13px] leading-[18px] text-muted-foreground">
                {profile.city}
              </span>
            </div>
          </Link>
        </div>
      </aside>

      <ProfessionalModal
        open={helpOpen}
        title={PROFESSIONAL_SIDEBAR_COPY.help}
        titleId="working-model-guide-title"
        onClose={() => setHelpOpen(false)}
      >
        <ol className="flex list-decimal flex-col gap-2 pl-5 font-sans text-sm leading-5 text-muted-foreground">
          {PROFESSIONAL_WORKING_MODEL_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </ProfessionalModal>
    </>
  );
}

ProfessionalSidebar.displayName = "ProfessionalSidebar";

export { ProfessionalSidebar };

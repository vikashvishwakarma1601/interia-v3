"use client";

import * as React from "react";

import { Bell } from "@phosphor-icons/react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { CharSwap } from "@/components/shared/char-swap/CharSwap";
import { Icon } from "@/components/shared/icon/icon";
import UserDropdown from "@/components/shared/navbar/UserDropdown";
import { SplitLink } from "@/components/shared/split-link/SplitLink";
import { Typography } from "@/components/ui";

import { useAuth } from "@/hooks/useAuth";

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  variant?: "light" | "dark";
  activeLink?: string;
  className?: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Designers", href: "/designer" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Services", href: "/services" },
];

function Navbar({ variant = "light", activeLink, className }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const { isAuthenticated } = useAuth();

  const isDark = variant === "dark";
  const textClass = isDark ? "text-primary-foreground" : "text-foreground";
  const mutedText = isDark
    ? "text-primary-foreground/70"
    : "text-foreground/75";
  const activeText = isDark ? "text-primary-foreground" : "text-foreground";

  const navLinkClassName = cn(
    "swap-trigger font-sans text-[0.938rem] font-medium leading-[1.25] tracking-normal transition-colors duration-500 ease-decore hover:text-foreground",
    isDark && "hover:text-primary-foreground",
  );

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 w-full font-sans",
        isDark ? "bg-foreground/20 backdrop-blur-md" : "bg-background",
        className,
      )}
    >
      <div className="flex h-[72px] w-full items-center justify-between gap-6 px-5 sm:px-6 lg:px-12">
        <Link href="/" className="flex shrink-0 items-center">
          <Typography
            variant="headline3"
            color="inherit"
            className={textClass}
            as="span"
          >
            Interia
          </Typography>
        </Link>

        <div className="flex items-center justify-end gap-3 lg:gap-6">
          <div className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-label={link.label}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    navLinkClassName,
                    isActive ? activeText : mutedText,
                  )}
                >
                  <CharSwap text={link.label} />
                </Link>
              );
            })}
          </div>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                className={cn(
                  "hidden size-11 cursor-pointer items-center justify-center rounded-full border border-border lg:flex",
                  mutedText,
                  "transition-colors duration-500 ease-decore hover:bg-muted hover:text-foreground",
                )}
                aria-label="Notifications"
              >
                <Icon icon={Bell} size="md" color="inherit" />
              </button>
              <UserDropdown />
            </div>
          ) : (
            <div className="flex items-center gap-6">
              <Link
                href="/auth/login"
                aria-label="Login"
                className={cn(
                  navLinkClassName,
                  "hidden text-foreground/75 sm:inline-flex",
                )}
              >
                <CharSwap text="Login" />
              </Link>
              <SplitLink
                href="/designer/onboarding"
                label="Join as Designer"
                className="hidden lg:inline-flex"
              />
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="relative inline-flex size-11 cursor-pointer items-center justify-center rounded-[12px] bg-foreground/8 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span className="relative h-0.5 w-[18px]" aria-hidden>
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-0.5 rounded-full bg-foreground transition-transform duration-500 ease-decore",
                  mobileOpen ? "rotate-45" : "-translate-y-[5px]",
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-0.5 rounded-full bg-foreground transition-transform duration-500 ease-decore",
                  mobileOpen ? "-rotate-45" : "translate-y-[5px]",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={cn("nav-menu lg:hidden", mobileOpen && "is-open")}
      >
        <div className="overflow-hidden" inert={!mobileOpen}>
          <div
            className={cn(
              "nav-menu-body flex flex-col gap-5 px-5 pt-2 pb-8 sm:px-6",
              isDark ? "text-primary-foreground" : "text-foreground",
            )}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-label={link.label}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(navLinkClassName, "text-foreground")}
                >
                  <CharSwap text={link.label} />
                </Link>
              );
            })}
            {!isAuthenticated ? (
              <>
                <Link
                  href="/auth/login"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Login"
                  className="swap-trigger text-[0.938rem] font-medium text-foreground"
                >
                  <CharSwap text="Login" />
                </Link>
                <SplitLink
                  href="/designer/onboarding"
                  label="Join as Designer"
                  className="mt-2"
                />
              </>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
}

Navbar.displayName = "Navbar";

export { Navbar };
export type { NavbarProps };

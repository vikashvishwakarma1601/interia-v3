"use client";

import * as React from "react";

import { Bell, List, X } from "@phosphor-icons/react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import UserDropdown from "@/components/shared/navbar/UserDropdown";
import { Button, Typography } from "@/components/ui";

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
  { label: "Inspiration", href: "/inspiration" },
];

function Navbar({ variant = "light", activeLink, className }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const { isAuthenticated } = useAuth();

  const isDark = variant === "dark";
  const textClass = isDark ? "text-white" : "text-foreground";
  const mutedText = isDark ? "text-white/60" : "text-slate-500";
  const activeText = isDark ? "text-white" : "text-primary";

  const navLinkClassName = cn(
    "font-sans text-sm font-medium leading-none transition-colors hover:text-primary",
  );

  return (
    <nav
      className={cn(
        "relative sticky top-0 z-50 flex w-full items-center justify-between px-6 py-4 font-sans sm:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-20",
        isDark ? "bg-transparent" : "border-b border-slate-100 bg-canvas",
        className,
      )}
    >
      <div className="flex items-center gap-10">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <Typography
              variant="overline"
              color="inherit"
              className="text-white"
              as="span"
            >
              A
            </Typography>
          </div>
          <Typography
            variant="subtitle2"
            color="inherit"
            className={textClass}
            as="span"
          >
            Interia
          </Typography>
        </Link>
      </div>

      <div className="hidden items-center justify-center gap-8 lg:flex">
        {NAV_LINKS.map((link) => {
          const isActive = activeLink === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                navLinkClassName,
                isActive ? activeText : mutedText,
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {isAuthenticated ? (
        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            className={cn(
              "hidden cursor-pointer lg:block",
              mutedText,
              "hover:text-primary",
            )}
            aria-label="Notifications"
          >
            <Icon icon={Bell} size="md" color="inherit" />
          </button>
          {/* <button
            type="button"
            className={cn(
              "hidden cursor-pointer lg:block",
              mutedText,
              "hover:text-primary",
            )}
            aria-label="Wishlist"
          >
            <Icon icon={Heart} size="md" color="inherit" />
          </button> */}
          <UserDropdown />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={cn("cursor-pointer lg:hidden", textClass)}
            aria-label="Toggle menu"
          >
            <Icon icon={mobileOpen ? X : List} size="lg" color="inherit" />
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-end gap-2">
          <Link href="/auth/login">
            <Button variant="link">Login</Button>
          </Link>
          <Link href="/designer/onboarding">
            <Button size="sm">Join as Designer</Button>
          </Link>
        </div>
      )}

      {mobileOpen && (
        <div
          className={cn(
            "absolute left-0 top-full z-50 flex w-full flex-col gap-4 px-6 py-6",
            isDark ? "bg-slate-900" : "border-b border-slate-100 bg-white",
          )}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeLink === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  navLinkClassName,
                  isActive ? activeText : mutedText,
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}

Navbar.displayName = "Navbar";

export { Navbar };
export type { NavbarProps };

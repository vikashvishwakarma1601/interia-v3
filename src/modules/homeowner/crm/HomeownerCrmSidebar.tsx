"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { Gear, SignOut } from "@/icons/phosphor";
import { Button } from "@/components/ui";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { useHomeownerCrm } from "@/modules/homeowner/crm/HomeownerCrmProvider";
import { getHomeownerCrmInitials } from "@/modules/homeowner/crm/lib/formatHomeownerCrm";
import { HOMEOWNER_DASHBOARD_NAV } from "@/modules/homeowner/crm/constants";
import { isHomeownerNavActive } from "@/modules/homeowner/utils";

import { Icon } from "@/icons/Icon";

function HomeownerCrmSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const { profile, totals } = useHomeownerCrm();
  const settingsActive = isHomeownerNavActive(pathname, "/homeowner/settings");
  const profileActive = isHomeownerNavActive(pathname, "/homeowner/profile");

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <aside
      aria-label="CRM navigation"
      className="flex w-full shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:sticky lg:top-6 lg:h-[calc(100dvh-3rem)] lg:w-60 lg:justify-between"
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-border px-5 py-5">
          <div className="flex flex-col gap-0.5">
            <Link
              href="/designer"
              className="font-display text-[26px] leading-8 tracking-tight text-foreground"
            >
              Interia
            </Link>
            <span className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
              Client CRM
            </span>
          </div>
          <Link
            href="/designer"
            className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-primary uppercase hover:underline lg:hidden"
          >
            Designers
          </Link>
        </div>

        <nav
          aria-label="CRM views"
          className="flex flex-wrap gap-1 px-3 py-3 lg:flex-1 lg:flex-col lg:flex-nowrap lg:overflow-y-auto"
        >
          {HOMEOWNER_DASHBOARD_NAV.map((item) => {
            const active = isHomeownerNavActive(pathname, item.href);
            const count =
              item.countKey === "quotes"
                ? totals.quotes
                : item.countKey === "responses"
                  ? totals.responses
                  : null;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-9 shrink-0 items-center justify-between gap-2 rounded-[14px] px-3 py-2 font-sans text-sm leading-5 transition-colors duration-150",
                  active
                    ? "bg-muted font-semibold text-foreground"
                    : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon icon={item.icon} size="sm" className="text-current" />
                  {item.label}
                </span>
                {count != null ? (
                  <span className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground tabular-nums">
                    {count}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-2 border-t border-border px-3 py-4">
        <Link
          href="/homeowner/settings"
          aria-current={settingsActive ? "page" : undefined}
          className={cn(
            "flex min-h-9 items-center gap-2.5 rounded-[14px] px-3 py-2 font-sans text-sm leading-5 transition-colors duration-150",
            settingsActive
              ? "bg-muted font-semibold text-foreground"
              : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground",
          )}
        >
          <Icon icon={Gear} size="sm" className="text-current" />
          Settings
        </Link>

        <Button
          variant="plain"
          type="button"
          onClick={handleLogout}
          className="flex min-h-9 items-center gap-2.5 rounded-[14px] px-3 py-2 font-sans text-sm leading-5 text-muted-foreground transition-colors duration-150 hover:bg-muted/60 hover:text-foreground"
        >
          <Icon icon={SignOut} size="sm" className="text-current" />
          Log out
        </Button>

        <Link
          href="/homeowner/profile"
          aria-label="Client profile"
          aria-current={profileActive ? "page" : undefined}
          className={cn(
            "mt-1 flex items-center gap-3 rounded-[14px] px-2 py-1.5 hover:bg-muted/60",
            profileActive && "bg-muted",
          )}
        >
          <div className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary font-sans text-xs font-semibold tracking-[0.05em] text-primary-foreground">
            {profile.avatarSrc ? (
              <Image
                src={profile.avatarSrc}
                alt=""
                fill
                unoptimized
                className="object-cover"
                sizes="36px"
              />
            ) : (
              getHomeownerCrmInitials(profile.name)
            )}
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
              {profile.name}
            </span>
            <span className="truncate font-sans text-[13px] leading-[18px] text-muted-foreground">
              {profile.city}
            </span>
          </div>
        </Link>
      </div>
    </aside>
  );
}

HomeownerCrmSidebar.displayName = "HomeownerCrmSidebar";

export { HomeownerCrmSidebar };

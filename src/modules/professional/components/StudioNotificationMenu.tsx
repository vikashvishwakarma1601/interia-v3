"use client";

import * as React from "react";

import {
  PROFESSIONAL_DASHBOARD_NOTIFICATIONS,
  type ProfessionalDashboardNotification,
} from "@/mocks/professional";
import { cn } from "@/lib/utils";
import { StudioIconButton } from "@/modules/professional/components/StudioIconButton";
import { StudioNotificationItem } from "@/modules/professional/components/StudioNotificationItem";
import {
  PROFESSIONAL_NOTIFICATION_COPY,
  PROFESSIONAL_SECTION_COPY,
} from "@/modules/professional/constants";
import { Button } from "@/components/ui";

type NotificationFilter = "all" | "unread";

function StudioNotificationMenu() {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const [open, setOpen] = React.useState(false);
  const [filter, setFilter] = React.useState<NotificationFilter>("all");
  const [items, setItems] = React.useState<ProfessionalDashboardNotification[]>(
    PROFESSIONAL_DASHBOARD_NOTIFICATIONS,
  );

  const unreadCount = items.filter((item) => item.unread).length;
  const visibleItems =
    filter === "unread" ? items.filter((item) => item.unread) : items;

  React.useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function markRead(id: string) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, unread: false } : item,
      ),
    );
  }

  function markAllRead() {
    setItems((current) => current.map((item) => ({ ...item, unread: false })));
  }

  return (
    <div ref={wrapperRef} className="relative">
      <StudioIconButton
        ref={buttonRef}
        icon="notifications_none"
        label={PROFESSIONAL_NOTIFICATION_COPY.buttonLabel}
        badge={unreadCount > 0}
        aria-expanded={open}
        aria-controls="notif-popover"
        onClick={() => setOpen((current) => !current)}
      />

      {open ? (
        <div
          id="notif-popover"
          role="region"
          aria-label={PROFESSIONAL_SECTION_COPY.notificationsAriaLabel}
          className="fixed inset-x-4 top-20 z-40 flex flex-col gap-3 rounded-2xl border border-outline-variant bg-card p-4 shadow-lg sm:absolute sm:inset-x-auto sm:top-14 sm:right-0 sm:w-96"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-sans text-[15px] leading-5 font-semibold text-foreground">
                {PROFESSIONAL_NOTIFICATION_COPY.title}
              </span>
              <span className="rounded-full bg-sage-tint px-2 py-0.5 font-sans text-xs leading-[14px] font-medium tracking-[0.2px] text-on-sage-tint tabular-nums">
                {unreadCount > 0
                  ? `${unreadCount} new`
                  : PROFESSIONAL_NOTIFICATION_COPY.caughtUp}
              </span>
            </div>
            <Button
              variant="plain"
              type="button"
              onClick={markAllRead}
              className="font-sans text-xs leading-4 text-muted-foreground hover:text-foreground"
            >
              {PROFESSIONAL_NOTIFICATION_COPY.markAllRead}
            </Button>
          </div>

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label={PROFESSIONAL_SECTION_COPY.notificationFilterAriaLabel}
          >
            {(["all", "unread"] as const).map((option) => {
              const selected = filter === option;
              return (
                <Button
                  variant="plain"
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(option)}
                  className={cn(
                    "rounded-full px-3 py-1 font-sans text-xs leading-[14px] font-medium tracking-[0.2px]",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface-container text-muted-foreground hover:text-foreground",
                  )}
                >
                  {option === "all"
                    ? PROFESSIONAL_NOTIFICATION_COPY.all
                    : PROFESSIONAL_NOTIFICATION_COPY.unread}
                </Button>
              );
            })}
          </div>

          {visibleItems.length > 0 ? (
            <ul className="flex flex-col divide-y divide-outline-variant/70">
              {visibleItems.map((item) => (
                <StudioNotificationItem
                  key={item.id}
                  item={item}
                  onSelect={markRead}
                />
              ))}
            </ul>
          ) : (
            <p className="py-4 text-center font-sans text-xs leading-4 text-muted-foreground">
              {PROFESSIONAL_NOTIFICATION_COPY.emptyUnread}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}

StudioNotificationMenu.displayName = "StudioNotificationMenu";

export { StudioNotificationMenu };

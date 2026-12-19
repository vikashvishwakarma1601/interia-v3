"use client";

import * as React from "react";

import { Search } from "@/icons/lucide";
import Image from "next/image";

import { cn } from "@/lib/utils";
import type { HomeownerChatThread } from "@/mocks/homeowner-messages";

import { Icon } from "@/icons/Icon";
import { Input, Typography, Button } from "@/components/ui";

type MessagesInboxColumnProps = {
  query: string;
  onQueryChange: (value: string) => void;
  threads: HomeownerChatThread[];
  activeId: string;
  onSelect: (id: string) => void;
};

function MessagesInboxColumn({
  query,
  onQueryChange,
  threads,
  activeId,
  onSelect,
}: MessagesInboxColumnProps) {
  return (
    <div className="flex w-full flex-col border-border bg-background lg:w-96 lg:max-w-md lg:border-r">
      <div className="border-b border-border px-6 py-6">
        <div className="relative mt-4">
          <Icon
            icon={Search}
            iconVariant="lucide"
            size="sm"
            color="inherit"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            name="search"
            type="search"
            placeholder="Search conversations…"
            autoComplete="email"
            aria-label="Search conversations"
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </div>
      </div>
      <ul className="flex-1 overflow-y-auto p-3">
        {threads.map((t) => {
          const isActive = t.id === activeId;
          return (
            <li key={t.id}>
              <Button
                variant="plain"
                type="button"
                onClick={() => onSelect(t.id)}
                className={cn(
                  "flex w-full gap-4 rounded-xl p-4 text-left transition-colors",
                  isActive
                    ? "border border-border bg-card shadow-sm"
                    : "hover:bg-card/60",
                )}
              >
                <div className="relative shrink-0">
                  {t.avatar ? (
                    <div className="relative size-12 overflow-hidden rounded-xl">
                      <Image
                        src={t.avatar}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                  ) : (
                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-sm font-bold text-primary">
                      {t.initials ?? t.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  {t.online ? (
                    <span className="absolute -bottom-1 -right-1 size-3 rounded-full border-2 border-background bg-success" />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <Typography
                      variant="bodySmallBold"
                      className={cn(
                        isActive ? "text-foreground" : "text-foreground",
                      )}
                      as="span"
                    >
                      {t.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      className={cn(
                        "shrink-0 text-xs font-bold",
                        isActive ? "text-primary" : "text-muted-foreground",
                      )}
                      as="span"
                    >
                      {t.timeLabel}
                    </Typography>
                  </div>
                  <Typography
                    variant="bodySmall"
                    className="mt-1 line-clamp-2 text-muted-foreground"
                    as="p"
                  >
                    {t.lastPreview}
                  </Typography>
                </div>
                {t.unread ? (
                  <span
                    className="mt-2 size-2 shrink-0 rounded-full bg-primary"
                    aria-hidden
                  />
                ) : null}
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

MessagesInboxColumn.displayName = "MessagesInboxColumn";

export { MessagesInboxColumn };

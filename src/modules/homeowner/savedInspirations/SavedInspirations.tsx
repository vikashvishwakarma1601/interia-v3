"use client";

import * as React from "react";

import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Plus,
} from "@/icons/lucide";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { HOMEOWNER_HUB_HEADER } from "@/modules/homeowner/constants";
import {
  HOMEOWNER_SAVED_INSPIRATION_ENTRIES,
  filterSavedInspirationEntries,
  type InspirationRoomFilter,
  type InspirationSortFilter,
  type InspirationStyleFilter,
} from "@/mocks/homeowner-saved-inspirations";
import {
  HOMEOWNER_SAVED_INSPIRATIONS_COPY,
  HOMEOWNER_SAVED_INSPIRATIONS_PAGE_SIZE,
  ROOM_FILTER_OPTIONS,
  SORT_FILTER_OPTIONS,
  STYLE_FILTER_OPTIONS,
} from "@/modules/homeowner/savedInspirations/constants";
import { HomeownerDashboardSelect } from "@/modules/homeowner/components/homeowner-dashboard-select/HomeownerDashboardSelect";
import { HomeownerPageHeader } from "@/modules/homeowner/components/homeowner-hub/HomeownerPageHeader";
import { SavedInspirationsGalleryCard } from "@/modules/homeowner/savedInspirations/SavedInspirationsGalleryCard";
import { SavedInspirationsListRow } from "@/modules/homeowner/savedInspirations/SavedInspirationsListRow";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

function SavedInspirations() {
  const [room, setRoom] = React.useState<InspirationRoomFilter>("all");
  const [style, setStyle] = React.useState<InspirationStyleFilter>("all");
  const [sort, setSort] = React.useState<InspirationSortFilter>("recommended");
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(
    () =>
      filterSavedInspirationEntries(
        HOMEOWNER_SAVED_INSPIRATION_ENTRIES,
        room,
        style,
        sort,
      ),
    [room, style, sort],
  );

  const pageCount = Math.max(
    1,
    Math.ceil(filtered.length / HOMEOWNER_SAVED_INSPIRATIONS_PAGE_SIZE),
  );

  React.useEffect(() => {
    setPage(1);
  }, [room, style, sort]);

  React.useEffect(() => {
    setPage((p) => Math.min(p, pageCount));
  }, [pageCount]);

  const paginated = React.useMemo(
    () =>
      filtered.slice(
        (page - 1) * HOMEOWNER_SAVED_INSPIRATIONS_PAGE_SIZE,
        page * HOMEOWNER_SAVED_INSPIRATIONS_PAGE_SIZE,
      ),
    [filtered, page],
  );

  const rangeStart =
    filtered.length === 0
      ? 0
      : (page - 1) * HOMEOWNER_SAVED_INSPIRATIONS_PAGE_SIZE + 1;
  const rangeEnd = Math.min(
    page * HOMEOWNER_SAVED_INSPIRATIONS_PAGE_SIZE,
    filtered.length,
  );
  const hub = HOMEOWNER_HUB_HEADER.savedInspirations;

  return (
    <div className="relative flex min-h-0 flex-1 flex-col bg-background">
      <div className="flex-1 overflow-y-auto px-6 pb-28 pt-4 lg:px-10">
        <div className="mx-auto max-w-6xl space-y-8 lg:space-y-12">
          <HomeownerPageHeader eyebrow={hub.eyebrow} title={hub.title} />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Typography
              variant="bodyMedium"
              className="w-full text-pretty text-lg font-normal leading-relaxed text-muted-foreground"
              as="p"
            >
              {HOMEOWNER_SAVED_INSPIRATIONS_COPY.description}
            </Typography>
            {/* <div className="flex shrink-0 gap-3 rounded-xl bg-card p-1.5 shadow-sm">
              <Button
                variant="primary"
                size="md"
                className="rounded-lg px-6 shadow-md"
                type="button"
                onClick={() => {
                  document
                    .getElementById("saved-inspiration-results")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Compare All
              </Button>
              <Button
                variant="ghost"
                size="md"
                type="button"
                className="rounded-lg bg-muted px-6 font-bold text-muted-foreground hover:bg-muted"
                onClick={() => {
                  window.print();
                }}
              >
                Export PDF
              </Button>
            </div> */}
          </div>

          <section
            className={cn(
              "flex flex-col gap-6 rounded-2xl border border-background/50 px-4 py-6 backdrop-blur-sm",
              "sm:px-6 sm:py-6 lg:flex-row items-start lg:justify-between",
              "bg-muted/50",
            )}
            aria-label="Filter saved inspirations"
          >
            <div className="flex flex-wrap items-center gap-4">
              <HomeownerDashboardSelect
                id="saved-inspo-room"
                label="Room"
                value={room}
                onValueChange={(v) => setRoom(v as InspirationRoomFilter)}
                options={ROOM_FILTER_OPTIONS}
                minWidthClass="min-w-48"
              />
              <HomeownerDashboardSelect
                id="saved-inspo-style"
                label="Style"
                value={style}
                onValueChange={(v) => setStyle(v as InspirationStyleFilter)}
                options={STYLE_FILTER_OPTIONS}
                minWidthClass="min-w-48"
              />
              <HomeownerDashboardSelect
                id="saved-inspo-sort"
                label="Sort"
                value={sort}
                onValueChange={(v) => setSort(v as InspirationSortFilter)}
                options={SORT_FILTER_OPTIONS}
                minWidthClass="min-w-56"
              />
            </div>

            <div className="flex items-center gap-4 lg:justify-end">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                View Mode
              </span>
              <div className="flex rounded-lg bg-muted/50 p-1">
                <Button
                  variant="plain"
                  type="button"
                  onClick={() => setView("grid")}
                  className={cn(
                    "rounded p-2 transition-colors",
                    view === "grid"
                      ? "bg-card text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-pressed={view === "grid"}
                  aria-label="Grid view"
                >
                  <Icon
                    icon={LayoutGrid}
                    iconVariant="lucide"
                    size="sm"
                    color="inherit"
                  />
                </Button>
                <Button
                  variant="plain"
                  type="button"
                  onClick={() => setView("list")}
                  className={cn(
                    "rounded p-2 transition-colors",
                    view === "list"
                      ? "bg-card text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-pressed={view === "list"}
                  aria-label="List view"
                >
                  <Icon
                    icon={List}
                    iconVariant="lucide"
                    size="sm"
                    color="inherit"
                  />
                </Button>
              </div>
            </div>
          </section>

          <div id="saved-inspiration-results">
            {filtered.length === 0 ? (
              <Typography
                variant="bodySmall"
                color="muted"
                className="text-center"
                as="p"
              >
                No saved inspirations match these filters.
              </Typography>
            ) : view === "grid" ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {paginated.map((item) => (
                  <SavedInspirationsGalleryCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {paginated.map((item) => (
                  <SavedInspirationsListRow key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="flex flex-col items-center justify-between gap-4 border-t border-border/80 pt-6 sm:flex-row">
              <Typography variant="bodySmall" color="muted" as="p">
                Showing {rangeStart}–{rangeEnd} of {filtered.length} saved
                inspirations
              </Typography>
              <div className="flex items-center gap-2">
                <Button
                  variant="plain"
                  type="button"
                  className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:bg-muted disabled:opacity-40"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                >
                  <Icon icon={ChevronLeft} iconVariant="lucide" size="sm" />
                </Button>
                {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                  <Button
                    variant="plain"
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg text-sm font-bold transition-colors",
                      n === page
                        ? "bg-primary text-white shadow-sm"
                        : "border border-border bg-card text-muted-foreground hover:bg-muted",
                    )}
                  >
                    {n}
                  </Button>
                ))}
                <Button
                  variant="plain"
                  type="button"
                  className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:bg-muted disabled:opacity-40"
                  disabled={page >= pageCount}
                  onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                  aria-label="Next page"
                >
                  <Icon icon={ChevronRight} iconVariant="lucide" size="sm" />
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <Link
        href="/inspiration"
        className="fixed bottom-20 right-6 z-30 flex size-16 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 md:right-10"
        aria-label="Browse inspiration"
      >
        <Icon
          icon={Plus}
          iconVariant="lucide"
          size="lg"
          className="text-white"
        />
      </Link>
    </div>
  );
}

SavedInspirations.displayName = "SavedInspirations";

export default SavedInspirations;

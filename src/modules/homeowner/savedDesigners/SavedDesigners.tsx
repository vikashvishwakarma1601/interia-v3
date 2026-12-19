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
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { HOMEOWNER_HUB_HEADER } from "@/modules/homeowner/constants";
import {
  HOMEOWNER_SAVED_DESIGNERS_DISPLAY,
  HOMEOWNER_SAVED_DESIGNERS_TOTAL,
} from "@/mocks/homeowner-saved-designers";
import {
  FILTER_PRICE_OPTIONS,
  FILTER_SORT_OPTIONS,
  FILTER_SPECIALIZATION_OPTIONS,
  HOMEOWNER_SAVED_DESIGNERS_COPY,
} from "@/modules/homeowner/savedDesigners/constants";
import { HomeownerDashboardSelect } from "@/modules/homeowner/components/homeowner-dashboard-select/HomeownerDashboardSelect";
import { HomeownerPageHeader } from "@/modules/homeowner/components/homeowner-hub/HomeownerPageHeader";
import { SavedDesignerCard } from "@/modules/homeowner/savedDesigners/SavedDesignerCard";
import { SavedDesignerListRow } from "@/modules/homeowner/savedDesigners/SavedDesignerListRow";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

type ViewMode = "grid" | "list";

function SavedDesigners() {
  const [viewMode, setViewMode] = React.useState<ViewMode>("grid");
  const [spec, setSpec] = React.useState("all");
  const [price, setPrice] = React.useState("any");
  const [sort, setSort] = React.useState("rating-desc");
  const page = 1;

  const shown = HOMEOWNER_SAVED_DESIGNERS_DISPLAY.length;
  const total = HOMEOWNER_SAVED_DESIGNERS_TOTAL;
  const totalPages = 3;
  const hub = HOMEOWNER_HUB_HEADER.savedDesigners;

  return (
    <div className="relative flex min-h-0 flex-1 flex-col bg-background">
      <div className="flex-1 overflow-y-auto px-6 pb-28 pt-4 lg:px-10">
        <div className="mx-auto max-w-6xl space-y-10">
          <HomeownerPageHeader eyebrow={hub.eyebrow} title={hub.title} />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Typography
              variant="bodyMedium"
              className="max-w-2xl text-pretty text-lg font-normal leading-relaxed text-muted-foreground"
              as="p"
            >
              {HOMEOWNER_SAVED_DESIGNERS_COPY.description}
            </Typography>
            {/* <div className="flex shrink-0 gap-1.5 rounded-xl bg-card p-1.5 shadow-sm">
              <Button
                variant="primary"
                className="rounded-lg px-6 shadow-sm"
                asChild
              >
                <Link href="/designer">Compare All</Link>
              </Button>
              <Button variant="plain"
                type="button"
                className="rounded-lg bg-muted px-6 py-2.5 text-sm font-bold text-muted-foreground transition-colors hover:bg-muted"
                onClick={() => toast.info("PDF export will be available soon.")}
              >
                Export PDF
              </Button>
            </div> */}
          </div>

          <div
            className={cn(
              "flex flex-col gap-6 rounded-2xl border border-background/50 px-4 py-6 backdrop-blur-sm",
              "sm:px-6 sm:py-6 lg:flex-row items-start lg:justify-between",
              "bg-muted/50",
            )}
          >
            <div className="flex flex-wrap items-center gap-4">
              <HomeownerDashboardSelect
                id="saved-spec"
                label="Specialization"
                value={spec}
                onValueChange={setSpec}
                options={FILTER_SPECIALIZATION_OPTIONS}
                minWidthClass="min-w-52"
              />
              <HomeownerDashboardSelect
                id="saved-price"
                label="Price range"
                value={price}
                onValueChange={setPrice}
                options={FILTER_PRICE_OPTIONS}
                minWidthClass="min-w-40"
              />
              <HomeownerDashboardSelect
                id="saved-sort"
                label="Sort order"
                value={sort}
                onValueChange={setSort}
                options={FILTER_SORT_OPTIONS}
                minWidthClass="min-w-60"
              />
            </div>

            <div className="flex items-center gap-4 lg:ml-auto">
              <Typography
                variant="caption"
                className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
                as="span"
              >
                View Mode
              </Typography>
              <div className="flex rounded-lg bg-muted/50 p-1">
                <Button
                  variant="plain"
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "rounded p-2 transition-colors",
                    viewMode === "grid"
                      ? "bg-card shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-label="Grid view"
                  aria-pressed={viewMode === "grid"}
                >
                  <Icon
                    icon={LayoutGrid}
                    iconVariant="lucide"
                    size="sm"
                    className={viewMode === "grid" ? "text-foreground" : ""}
                  />
                </Button>
                <Button
                  variant="plain"
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "rounded p-2 transition-colors",
                    viewMode === "list"
                      ? "bg-card shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-label="List view"
                  aria-pressed={viewMode === "list"}
                >
                  <Icon
                    icon={List}
                    iconVariant="lucide"
                    size="sm"
                    className={viewMode === "list" ? "text-foreground" : ""}
                  />
                </Button>
              </div>
            </div>
          </div>

          {viewMode === "grid" ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {HOMEOWNER_SAVED_DESIGNERS_DISPLAY.map((d) => (
                <SavedDesignerCard key={d.id} designer={d} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {HOMEOWNER_SAVED_DESIGNERS_DISPLAY.map((d) => (
                <SavedDesignerListRow key={d.id} designer={d} />
              ))}
            </div>
          )}

          <div className="flex flex-col items-center justify-between gap-4 border-t border-border/80 pt-8 sm:flex-row">
            <Typography
              variant="bodySmall"
              className="text-muted-foreground"
              as="p"
            >
              Showing {shown} of {total} saved designers
            </Typography>
            <div className="flex items-center gap-2">
              <Button
                variant="plain"
                type="button"
                className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground"
                disabled
                aria-label="Previous page"
              >
                <Icon icon={ChevronLeft} iconVariant="lucide" size="sm" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <Button
                  variant="plain"
                  key={n}
                  type="button"
                  onClick={() => {
                    if (n === 1) return;
                    toast.info(
                      "More saved designers will appear here in a future update.",
                    );
                  }}
                  className={cn(
                    "flex size-9 items-center justify-center rounded-lg text-sm font-bold transition-colors",
                    page === n
                      ? "bg-primary text-white shadow-sm"
                      : "border border-border bg-card text-muted-foreground",
                  )}
                >
                  {n}
                </Button>
              ))}
              <Button
                variant="plain"
                type="button"
                className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground"
                onClick={() =>
                  toast.info(
                    "More saved designers will appear here in a future update.",
                  )
                }
                aria-label="Next page"
              >
                <Icon icon={ChevronRight} iconVariant="lucide" size="sm" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Link
        href="/designer"
        className="fixed bottom-20 right-6 z-30 flex size-16 items-center justify-center rounded-full bg-primary text-white shadow-lift transition-transform hover:scale-105 md:right-10"
        aria-label="Find designers"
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

SavedDesigners.displayName = "SavedDesigners";

export default SavedDesigners;

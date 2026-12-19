"use client";

import * as React from "react";

import { Hourglass } from "@/icons/phosphor";
import { toast } from "sonner";

import {
  HOMEOWNER_CRM_INSPECTOR_FILTERS,
  HOMEOWNER_CRM_RESPONSES_PER_PAGE,
} from "@/modules/homeowner/crm/constants";
import { HomeownerCrmFilterPills } from "@/modules/homeowner/crm/components/HomeownerCrmFilterPills";
import { HomeownerCrmPagination } from "@/modules/homeowner/crm/components/HomeownerCrmPagination";
import { HomeownerCrmResponseCard } from "@/modules/homeowner/crm/components/HomeownerCrmResponseCard";
import { useHomeownerCrm } from "@/modules/homeowner/crm/HomeownerCrmProvider";
import type {
  HomeownerCrmResponseFilter,
  HomeownerCrmResponseSort,
} from "@/modules/homeowner/crm/types";

import { Icon } from "@/icons/Icon";
import { Select } from "@/components/ui";

function HomeownerCrmResponsesInspector() {
  const { quotes, selectedQuoteId, credits, unlockResponse } =
    useHomeownerCrm();
  const [filter, setFilter] = React.useState<HomeownerCrmResponseFilter>("all");
  const [sort, setSort] = React.useState<HomeownerCrmResponseSort>("newest");
  const [page, setPage] = React.useState(1);

  const quote =
    quotes.find((item) => item.id === selectedQuoteId) ?? quotes[0] ?? null;

  React.useEffect(() => {
    setPage(1);
  }, [selectedQuoteId]);

  const filteredResponses = React.useMemo(() => {
    if (!quote) return [];
    const next = quote.responses.filter((response) => {
      if (filter === "unlocked") return response.unlocked;
      if (filter === "locked") return !response.unlocked;
      return true;
    });

    return next.toSorted((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "fee-low") return a.fee - b.fee;
      return a.ageRank - b.ageRank;
    });
  }, [filter, quote, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredResponses.length / HOMEOWNER_CRM_RESPONSES_PER_PAGE),
  );
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * HOMEOWNER_CRM_RESPONSES_PER_PAGE;
  const pageItems = filteredResponses.slice(
    start,
    start + HOMEOWNER_CRM_RESPONSES_PER_PAGE,
  );

  return (
    <section
      id="proposals-inspector"
      aria-labelledby="inspector-heading"
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 md:flex-row md:items-center">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <span className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
              Selected Record
            </span>
            <span className="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-sky-800 uppercase tabular-nums">
              {quote
                ? quote.responses.length === 1
                  ? "1 Response"
                  : `${quote.responses.length} Responses`
                : "0 Responses"}
            </span>
          </div>
          <h2
            id="inspector-heading"
            className="font-display text-[26px] leading-8 text-foreground"
          >
            {quote?.title ?? "No quote selected"}
          </h2>
          <p className="font-sans text-[13px] leading-[18px] text-muted-foreground tabular-nums">
            {quote
              ? `${quote.meta} · Unlock locked studio quotes with 1 credit.`
              : "Select a project brief from the pipeline above."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <HomeownerCrmFilterPills
            label="Filter responses by lock status"
            value={filter}
            options={[...HOMEOWNER_CRM_INSPECTOR_FILTERS]}
            onChange={(next) => {
              setFilter(next);
              setPage(1);
            }}
          />
          <Select
            aria-label="Sort responses"
            value={sort}
            onValueChange={(value) => {
              setSort(value as HomeownerCrmResponseSort);
              setPage(1);
            }}
            options={[
              { value: "newest", label: "Newest" },
              { value: "rating", label: "Top Rated" },
              { value: "fee-low", label: "Lowest Fee" },
            ]}
            triggerClassName="h-auto min-h-0 rounded-full border border-border bg-card py-1.5 pr-7 pl-3 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-foreground uppercase hover:bg-card focus:border-primary"
          />
        </div>
      </div>

      {filteredResponses.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-10 text-center">
          <Icon icon={Hourglass} size="lg" className="text-muted-foreground" />
          <h3 className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
            No studio responses yet
          </h3>
          <p className="max-w-sm font-sans text-[13px] leading-[18px] text-pretty text-muted-foreground">
            Studios haven&apos;t responded to this brief yet, or none match the
            selected filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {pageItems.map((response) => (
            <HomeownerCrmResponseCard
              key={response.id}
              response={response}
              credits={credits}
              onUnlock={() => {
                if (!quote) return;
                const unlocked = unlockResponse(quote.id, response.id);
                if (!unlocked) {
                  toast.error("Add a credit to unlock this studio quote.");
                }
              }}
            />
          ))}
        </div>
      )}

      {filteredResponses.length > 0 ? (
        <HomeownerCrmPagination
          page={currentPage}
          totalPages={totalPages}
          leadingLabel={`Showing ${start + 1}–${start + pageItems.length} of ${filteredResponses.length}`}
          pageLabel={`${currentPage} / ${totalPages}`}
          onPrev={() => setPage((current) => Math.max(1, current - 1))}
          onNext={() => setPage((current) => current + 1)}
          className="border-t border-border pt-3"
        />
      ) : null}
    </section>
  );
}

HomeownerCrmResponsesInspector.displayName = "HomeownerCrmResponsesInspector";

export { HomeownerCrmResponsesInspector };

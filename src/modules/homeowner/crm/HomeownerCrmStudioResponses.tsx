"use client";

import * as React from "react";

import { FunnelX, Info, MagnifyingGlass } from "@/icons/phosphor";
import { toast } from "sonner";

import {
  HOMEOWNER_CRM_CREDIT_PACKS,
  HOMEOWNER_CRM_RESPONSE_FILTERS,
  HOMEOWNER_CRM_RESPONSES_PER_PAGE,
} from "@/modules/homeowner/crm/constants";
import { HomeownerCrmCommandBar } from "@/modules/homeowner/crm/components/HomeownerCrmCommandBar";
import { HomeownerCrmFilterPills } from "@/modules/homeowner/crm/components/HomeownerCrmFilterPills";
import { HomeownerCrmModal } from "@/modules/homeowner/crm/components/HomeownerCrmModal";
import { HomeownerCrmPagination } from "@/modules/homeowner/crm/components/HomeownerCrmPagination";
import { HomeownerCrmResponseCard } from "@/modules/homeowner/crm/components/HomeownerCrmResponseCard";
import { useHomeownerCrm } from "@/modules/homeowner/crm/HomeownerCrmProvider";
import type {
  HomeownerCrmResponseFilter,
  HomeownerCrmResponseSort,
} from "@/modules/homeowner/crm/types";

import { Icon } from "@/icons/Icon";
import { Button, Textarea, Input, Label, Select } from "@/components/ui";

function shortQuoteLabel(title: string) {
  return title.split(/\s+/).slice(0, 2).join(" ");
}

function HomeownerCrmStudioResponses() {
  const {
    quotes,
    credits,
    profile,
    unlockResponse,
    toggleShortlist,
    addCredits,
  } = useHomeownerCrm();

  const [filter, setFilter] = React.useState<HomeownerCrmResponseFilter>("all");
  const [sort, setSort] = React.useState<HomeownerCrmResponseSort>("newest");
  const [quoteScope, setQuoteScope] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [topupOpen, setTopupOpen] = React.useState(false);
  const [selectedPack, setSelectedPack] = React.useState(5);
  const [contactStudio, setContactStudio] = React.useState<string | null>(null);
  const [contactMessage, setContactMessage] = React.useState("");

  const allResponses = React.useMemo(() => {
    return quotes.flatMap((quote) =>
      quote.responses.map((response) => ({
        quoteId: quote.id,
        quoteTitle: quote.title,
        response,
      })),
    );
  }, [quotes]);

  const quoteOptions = React.useMemo(() => {
    return quotes
      .filter((quote) => quote.responses.length > 0)
      .map((quote) => ({
        id: quote.id,
        label: `${shortQuoteLabel(quote.title)} (${quote.responses.length})`,
      }));
  }, [quotes]);

  const filteredResponses = React.useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    const next = allResponses.filter(({ quoteId, quoteTitle, response }) => {
      const matchesSearch =
        !normalized ||
        response.studio.toLowerCase().includes(normalized) ||
        quoteTitle.toLowerCase().includes(normalized);
      const matchesQuote = quoteScope === "all" || quoteId === quoteScope;
      const matchesFilter =
        filter === "all" ||
        (filter === "unlocked" && response.unlocked) ||
        (filter === "locked" && !response.unlocked) ||
        (filter === "shortlisted" && response.shortlisted);
      return matchesSearch && matchesQuote && matchesFilter;
    });

    return next.toSorted((a, b) => {
      if (sort === "rating") return b.response.rating - a.response.rating;
      if (sort === "fee-low") return a.response.fee - b.response.fee;
      return a.response.ageRank - b.response.ageRank;
    });
  }, [allResponses, filter, quoteScope, searchQuery, sort]);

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

  function resetFilters() {
    setSearchQuery("");
    setQuoteScope("all");
    setFilter("all");
    setSort("newest");
    setPage(1);
  }

  function handleUnlock(quoteId: string, responseId: string) {
    const unlocked = unlockResponse(quoteId, responseId);
    if (!unlocked) {
      toast.error("Add credits to unlock studio fee breakdowns.");
    }
  }

  return (
    <>
      <HomeownerCrmCommandBar
        title={`${profile.name} — Studio Responses`}
        eyebrow="Proposal Inbox"
        variant="responses"
        onAddCredit={() => setTopupOpen(true)}
      />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 md:px-10">
        {credits <= 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-warning/30 bg-warning/10 px-4 py-3">
            <div className="flex items-center gap-2.5 text-warning">
              <Icon icon={Info} size="sm" className="text-warning" />
              <span className="font-sans text-[13px] leading-[18px]">
                You have 0 credits remaining. Add credits to unlock studio fee
                breakdowns.
              </span>
            </div>
            <Button
              type="button"
              variant="primary"
              size="sm"
              className="h-8 px-4 text-[11px]"
              onClick={() => setTopupOpen(true)}
            >
              Top Up Credits
            </Button>
          </div>
        ) : null}

        <section
          aria-labelledby="responses-heading"
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <h2
                id="responses-heading"
                className="font-sans text-lg leading-6 font-semibold tracking-[-0.006em] text-foreground"
              >
                All Studio Proposals
              </h2>
              <span className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground tabular-nums">
                {filteredResponses.length === 0
                  ? "0"
                  : `${start + 1}–${start + pageItems.length} of ${filteredResponses.length}`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Label className="flex items-center rounded-full border border-border bg-muted px-3.5 py-1.5 focus-within:border-primary">
                <Icon
                  icon={MagnifyingGlass}
                  size="sm"
                  className="mr-1.5 text-muted-foreground"
                />
                <Input
                  appearance="plain"
                  type="search"
                  aria-label="Search studio responses"
                  placeholder="Search studio or brief..."
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                    setPage(1);
                  }}
                  className="w-40 border-0 bg-transparent p-0 font-sans text-[13px] leading-[18px] text-foreground outline-none placeholder:text-muted-foreground sm:w-48"
                />
              </Label>

              <Select
                aria-label="Filter by project quote"
                value={quoteScope}
                onValueChange={(value) => {
                  setQuoteScope(value);
                  setPage(1);
                }}
                options={[
                  {
                    value: "all",
                    label: `All Quotes (${allResponses.length})`,
                  },
                  ...quoteOptions.map((option) => ({
                    value: option.id,
                    label: option.label,
                  })),
                ]}
                triggerClassName="h-auto min-h-0 rounded-full border border-border bg-muted py-1.5 pr-7 pl-3.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-foreground uppercase hover:bg-muted focus:border-primary"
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
                triggerClassName="h-auto min-h-0 rounded-full border border-border bg-muted py-1.5 pr-7 pl-3.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-foreground uppercase hover:bg-muted focus:border-primary"
              />
            </div>
          </div>

          <HomeownerCrmFilterPills
            label="Filter by proposal status"
            value={filter}
            options={[...HOMEOWNER_CRM_RESPONSE_FILTERS]}
            onChange={(next) => {
              setFilter(next);
              setPage(1);
            }}
          />

          {filteredResponses.length === 0 ? (
            <div className="flex flex-col items-center gap-2.5 py-12 text-center">
              <Icon
                icon={FunnelX}
                size="lg"
                className="text-muted-foreground"
              />
              <h3 className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
                No matching studio responses
              </h3>
              <p className="max-w-sm font-sans text-[13px] leading-[18px] text-pretty text-muted-foreground">
                Clear your search or switch the quote and status filters to view
                available proposals.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-1 h-8 border-border px-4 text-[11px]"
                onClick={resetFilters}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {pageItems.map(({ quoteId, quoteTitle, response }) => (
                <HomeownerCrmResponseCard
                  key={response.id}
                  response={response}
                  credits={credits}
                  quoteTitle={quoteTitle}
                  onUnlock={() => handleUnlock(quoteId, response.id)}
                  onShortlist={() => toggleShortlist(quoteId, response.id)}
                  onContact={() => {
                    setContactStudio(response.studio);
                    setContactMessage("");
                  }}
                />
              ))}
            </div>
          )}

          {filteredResponses.length > 0 ? (
            <HomeownerCrmPagination
              page={currentPage}
              totalPages={totalPages}
              pageLabel={`Page ${currentPage} of ${totalPages}`}
              onPrev={() => setPage((current) => Math.max(1, current - 1))}
              onNext={() => setPage((current) => current + 1)}
              className="border-t border-border pt-3"
            />
          ) : null}
        </section>
      </main>

      <HomeownerCrmModal
        open={contactStudio != null}
        title={contactStudio ? `Message ${contactStudio}` : "Contact Studio"}
        titleId="contact-modal-title"
        onClose={() => setContactStudio(null)}
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!contactMessage.trim() || !contactStudio) return;
            toast.success(`Message sent to ${contactStudio}.`);
            setContactStudio(null);
          }}
        >
          <Textarea
            label="Message"
            rows={4}
            required
            value={contactMessage}
            placeholder="Share preferred consultation times or follow-up questions..."
            onChange={(event) => setContactMessage(event.target.value)}
          />
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setContactStudio(null)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Send Message
            </Button>
          </div>
        </form>
      </HomeownerCrmModal>

      <HomeownerCrmModal
        open={topupOpen}
        title="Add Unlock Credits"
        titleId="topup-modal-title"
        onClose={() => setTopupOpen(false)}
        className="max-w-md"
      >
        <div className="grid grid-cols-3 gap-3 tabular-nums">
          {HOMEOWNER_CRM_CREDIT_PACKS.map((pack) => {
            const selected = selectedPack === pack.amount;
            return (
              <Button
                variant="plain"
                key={pack.amount}
                type="button"
                onClick={() => setSelectedPack(pack.amount)}
                className={
                  selected
                    ? "rounded-[20px] border border-primary bg-muted p-3 text-center shadow-sm"
                    : "rounded-[20px] border border-border bg-muted p-3 text-center shadow-sm hover:border-primary"
                }
              >
                <span className="block font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
                  {pack.label}
                </span>
                <span className="block font-sans text-[13px] leading-[18px] text-muted-foreground">
                  {pack.price}
                </span>
              </Button>
            );
          })}
        </div>
        <Button
          type="button"
          variant="primary"
          size="sm"
          fullWidth
          onClick={() => {
            addCredits(selectedPack);
            setTopupOpen(false);
            toast.success(
              selectedPack === 1
                ? "1 credit added."
                : `${selectedPack} credits added.`,
            );
          }}
        >
          Confirm Top-Up
        </Button>
      </HomeownerCrmModal>
    </>
  );
}

HomeownerCrmStudioResponses.displayName = "HomeownerCrmStudioResponses";

export default HomeownerCrmStudioResponses;

"use client";

import * as React from "react";

import { MagnifyingGlass } from "@/icons/phosphor";

import { DESIGNER_CARD_ITEMS } from "@/mocks/designer-listing";
import { DesignerCard } from "@/modules/designer/designerListing/components/DesignerCard";
import { HomeownerCrmWorkspace } from "@/modules/homeowner/crm/HomeownerCrmWorkspace";

import { Icon } from "@/icons/Icon";
import { Input, Label } from "@/components/ui";

function HomeownerCrmBrowseStudios() {
  const [query, setQuery] = React.useState("");

  const studios = React.useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return DESIGNER_CARD_ITEMS;
    return DESIGNER_CARD_ITEMS.filter((studio) => {
      return (
        studio.name.toLowerCase().includes(normalized) ||
        studio.location.toLowerCase().includes(normalized) ||
        studio.styleKeywords.includes(normalized)
      );
    });
  }, [query]);

  return (
    <HomeownerCrmWorkspace title="Browse Studios">
      {() => (
        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 md:px-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                Marketplace
              </span>
              <h2 className="font-display text-[26px] leading-8 text-foreground">
                Find a studio for your next brief
              </h2>
            </div>
            <Label className="flex items-center rounded-full border border-border bg-muted px-3.5 py-1.5 focus-within:border-primary">
              <Icon
                icon={MagnifyingGlass}
                size="sm"
                className="mr-1.5 text-muted-foreground"
              />
              <Input
                appearance="plain"
                type="search"
                aria-label="Search studios"
                placeholder="Search studios..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-48 border-0 bg-transparent p-0 font-sans text-[13px] leading-[18px] text-foreground outline-none placeholder:text-muted-foreground"
              />
            </Label>
          </div>

          {studios.length === 0 ? (
            <p className="py-10 text-center font-sans text-[13px] leading-[18px] text-muted-foreground">
              No studios match your search.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {studios.map((studio) => (
                <DesignerCard key={studio.id} designer={studio} />
              ))}
            </div>
          )}
        </main>
      )}
    </HomeownerCrmWorkspace>
  );
}

HomeownerCrmBrowseStudios.displayName = "HomeownerCrmBrowseStudios";

export default HomeownerCrmBrowseStudios;

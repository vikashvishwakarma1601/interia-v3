"use client";

import * as React from "react";

import { HOMEOWNER_HUB_HEADER } from "@/mocks/homeowner-hub-headings";
import { HomeownerPageHeader } from "@/modules/homeowner/components/homeowner-hub/HomeownerPageHeader";
import { HomeownerOverviewFab } from "@/modules/homeowner/overview/components/HomeownerOverviewFab";
import { OverviewActiveProjectSection } from "@/modules/homeowner/overview/components/OverviewActiveProjectSection";
import { OverviewBudgetMessagesSuggestRow } from "@/modules/homeowner/overview/components/OverviewBudgetMessagesSuggestRow";
import { OverviewEngagementAside } from "@/modules/homeowner/overview/components/OverviewEngagementAside";
import { OverviewInspirationsAndDesignersRow } from "@/modules/homeowner/overview/components/OverviewInspirationsAndDesignersRow";

function Overview() {
  const h = HOMEOWNER_HUB_HEADER.overview;
  return (
    <>
      <div className="relative flex-1 overflow-y-auto bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-6 lg:gap-8 lg:px-10 lg:py-8">
          <HomeownerPageHeader
            eyebrow={h.eyebrow}
            welcomeFirstName={h.welcomeFirstName}
          />
          <div className="grid gap-6 lg:grid-cols-12">
            <OverviewActiveProjectSection />
            <OverviewEngagementAside />
          </div>
          <OverviewBudgetMessagesSuggestRow />
          <OverviewInspirationsAndDesignersRow />
        </div>
        <HomeownerOverviewFab />
      </div>
    </>
  );
}

Overview.displayName = "Overview";

export default Overview;

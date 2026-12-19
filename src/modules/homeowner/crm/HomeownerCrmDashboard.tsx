"use client";

import { HomeownerCrmKpiStrip } from "@/modules/homeowner/crm/components/HomeownerCrmKpiStrip";
import { HomeownerCrmQuotesPipeline } from "@/modules/homeowner/crm/components/HomeownerCrmQuotesPipeline";
import { HomeownerCrmResponsesInspector } from "@/modules/homeowner/crm/components/HomeownerCrmResponsesInspector";
import { useHomeownerCrm } from "@/modules/homeowner/crm/HomeownerCrmProvider";
import { HomeownerCrmWorkspace } from "@/modules/homeowner/crm/HomeownerCrmWorkspace";

function HomeownerCrmDashboard() {
  const { profile } = useHomeownerCrm();

  return (
    <HomeownerCrmWorkspace title={`${profile.name} — Dashboard`}>
      {({ openEditQuote, openDeleteQuote }) => (
        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-4 py-8 sm:px-6 md:px-10">
          <HomeownerCrmKpiStrip />
          <HomeownerCrmQuotesPipeline
            onEditQuote={openEditQuote}
            onDeleteQuote={openDeleteQuote}
          />
          <HomeownerCrmResponsesInspector />
        </main>
      )}
    </HomeownerCrmWorkspace>
  );
}

HomeownerCrmDashboard.displayName = "HomeownerCrmDashboard";

export default HomeownerCrmDashboard;

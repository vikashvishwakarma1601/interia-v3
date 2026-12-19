"use client";

import { useHomeownerCrm } from "@/modules/homeowner/crm/HomeownerCrmProvider";

function HomeownerCrmKpiStrip() {
  const { totals } = useHomeownerCrm();

  const metrics = [
    { label: "Saved Briefs", value: String(totals.quotes) },
    { label: "Total Responses", value: String(totals.responses) },
    {
      label: "Unlocked Bids",
      value: `${totals.unlocked} of ${totals.responses}`,
    },
    { label: "Active Stage", value: `${totals.active} Reviewing` },
  ];

  return (
    <section
      aria-label="Pipeline metrics"
      className="grid grid-cols-2 gap-3 tabular-nums lg:grid-cols-4"
    >
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex flex-col gap-1 rounded-[20px] border border-border bg-card p-4 shadow-sm"
        >
          <span className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
            {metric.label}
          </span>
          <span className="font-sans text-lg leading-6 font-semibold tracking-[-0.006em] text-foreground">
            {metric.value}
          </span>
        </div>
      ))}
    </section>
  );
}

HomeownerCrmKpiStrip.displayName = "HomeownerCrmKpiStrip";

export { HomeownerCrmKpiStrip };

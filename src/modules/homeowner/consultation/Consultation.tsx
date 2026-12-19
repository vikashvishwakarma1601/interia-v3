"use client";

import * as React from "react";

import { HOMEOWNER_HUB_HEADER } from "@/modules/homeowner/constants";
import { HomeownerPageHeader } from "@/modules/homeowner/components/homeowner-hub/HomeownerPageHeader";
import { HOMEOWNER_CONSULTATIONS } from "@/mocks/homeowner-consultation";
import { ConsultationCard } from "@/modules/homeowner/consultation/ConsultationCard";
import { ConsultationSidebar } from "@/modules/homeowner/consultation/ConsultationSidebar";

import { Typography, Button } from "@/components/ui";

function Consultation() {
  const completedConsultations = HOMEOWNER_CONSULTATIONS.filter(
    (item) => item.variant === "completed",
  );
  const upcomingConsultations = HOMEOWNER_CONSULTATIONS.filter(
    (item) => item.variant !== "completed",
  );

  const h = HOMEOWNER_HUB_HEADER.consultation;
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background">
      <div className="shrink-0 border-b border-border bg-background px-6 py-4 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <HomeownerPageHeader eyebrow={h.eyebrow} title={h.title} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-6 pb-14 pt-6 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-5 md:col-span-8 lg:col-span-8">
            <div className="flex items-center justify-between gap-4">
              <Typography
                variant="bodySmallBold"
                className="text-foreground"
                as="p"
              >
                Upcoming Meetings
              </Typography>
              <Button
                variant="plain"
                type="button"
                className="text-sm font-bold text-primary hover:text-primary/80"
              >
                View History
              </Button>
            </div>

            <div className="space-y-6">
              {upcomingConsultations.map((item) => (
                <ConsultationCard key={item.id} item={item} />
              ))}
            </div>

            <div className="flex items-center justify-between gap-4">
              <Typography
                variant="bodySmallBold"
                className="text-foreground"
                as="p"
              >
                Past Meetings
              </Typography>
              <Button
                variant="plain"
                type="button"
                className="text-sm font-bold text-primary hover:text-primary/80"
              >
                View History
              </Button>
            </div>

            <div className="space-y-6">
              {completedConsultations.map((item) => (
                <ConsultationCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <ConsultationSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}

Consultation.displayName = "Consultation";

export default Consultation;

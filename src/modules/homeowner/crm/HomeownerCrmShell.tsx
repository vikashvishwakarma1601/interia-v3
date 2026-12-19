"use client";

import type { ReactNode } from "react";

import { HomeownerCrmSidebar } from "@/modules/homeowner/crm/HomeownerCrmSidebar";

function HomeownerCrmShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col gap-5 p-4 md:p-6 lg:flex-row">
        <HomeownerCrmSidebar />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col lg:min-h-[calc(100dvh-3rem)]">
          {children}
        </div>
      </div>
    </div>
  );
}

HomeownerCrmShell.displayName = "HomeownerCrmShell";

export { HomeownerCrmShell };

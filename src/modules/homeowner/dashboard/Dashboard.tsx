"use client";

import * as React from "react";

import { DashboardSidebar } from "@/modules/homeowner/dashboard/DashboardSidebar";

interface DashboardProps {
  children: React.ReactNode;
}

function Dashboard({ children }: DashboardProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <DashboardSidebar />

        <div className="flex min-w-0 max-w-6xl mx-auto flex-1 flex-col px-0 pt-4 bg-background">
          {children}
        </div>
      </div>
    </div>
  );
}

Dashboard.displayName = "Dashboard";

export { Dashboard };
export type { DashboardProps };

"use client";

import type { ReactNode } from "react";

import { HomeownerCrmShell } from "@/modules/homeowner/crm/HomeownerCrmShell";

interface DashboardProps {
  children: ReactNode;
}

function Dashboard({ children }: DashboardProps) {
  return <HomeownerCrmShell>{children}</HomeownerCrmShell>;
}

Dashboard.displayName = "Dashboard";

export { Dashboard };
export type { DashboardProps };

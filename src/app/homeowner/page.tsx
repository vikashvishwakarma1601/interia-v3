import type { Metadata } from "next";

import HomeownerCrmDashboard from "@/modules/homeowner/crm/HomeownerCrmDashboard";

export const metadata: Metadata = {
  title: "User Dashboard — CRM View",
};

export default function HomeownerOverviewPage() {
  return <HomeownerCrmDashboard />;
}

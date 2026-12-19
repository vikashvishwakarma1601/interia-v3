import type { Metadata } from "next";

import HomeownerCrmBrowseStudios from "@/modules/homeowner/crm/HomeownerCrmBrowseStudios";

export const metadata: Metadata = {
  title: "Browse Studios",
};

export default function HomeownerBrowseStudiosPage() {
  return <HomeownerCrmBrowseStudios />;
}

import type { Metadata } from "next";

import HomeownerCrmProfile from "@/modules/homeowner/crm/HomeownerCrmProfile";

export const metadata: Metadata = {
  title: "Client Profile",
};

export default function HomeownerProfilePage() {
  return <HomeownerCrmProfile />;
}

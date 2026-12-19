import type { Metadata } from "next";

import HomeownerCrmSavedQuotes from "@/modules/homeowner/crm/HomeownerCrmSavedQuotes";

export const metadata: Metadata = {
  title: "Saved Quotes",
};

export default function HomeownerSavedQuotesPage() {
  return <HomeownerCrmSavedQuotes />;
}

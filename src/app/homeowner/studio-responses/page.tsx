import type { Metadata } from "next";

import HomeownerCrmStudioResponses from "@/modules/homeowner/crm/HomeownerCrmStudioResponses";

export const metadata: Metadata = {
  title: "Studio Responses",
};

export default function HomeownerStudioResponsesPage() {
  return <HomeownerCrmStudioResponses />;
}

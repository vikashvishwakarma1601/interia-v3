import type { Metadata } from "next";

import ProfessionalAnalytics from "@/modules/professional/ProfessionalAnalytics";
import { PROFESSIONAL_PAGE_COPY } from "@/modules/professional/constants";

export const metadata: Metadata = {
  title: PROFESSIONAL_PAGE_COPY.analytics.metadataTitle,
};

export default function ProfessionalProposalsPage() {
  return <ProfessionalAnalytics />;
}

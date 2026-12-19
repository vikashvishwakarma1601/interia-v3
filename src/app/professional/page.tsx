import type { Metadata } from "next";

import ProfessionalDashboard from "@/modules/professional/ProfessionalDashboard";
import { PROFESSIONAL_PAGE_COPY } from "@/modules/professional/constants";

export const metadata: Metadata = {
  title: PROFESSIONAL_PAGE_COPY.dashboard.metadataTitle,
};

export default function ProfessionalOverviewPage() {
  return <ProfessionalDashboard />;
}

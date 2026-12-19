import type { Metadata } from "next";

import ProfessionalLeads from "@/modules/professional/ProfessionalLeads";
import { PROFESSIONAL_PAGE_COPY } from "@/modules/professional/constants";

export const metadata: Metadata = {
  title: PROFESSIONAL_PAGE_COPY.leads.metadataTitle,
};

export default function ProfessionalLeadsPage() {
  return <ProfessionalLeads />;
}

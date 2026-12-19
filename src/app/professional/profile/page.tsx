import type { Metadata } from "next";

import ProfessionalPortfolio from "@/modules/professional/ProfessionalPortfolio";
import { PROFESSIONAL_PAGE_COPY } from "@/modules/professional/constants";

export const metadata: Metadata = {
  title: PROFESSIONAL_PAGE_COPY.portfolio.metadataTitle,
};

export default function ProfessionalProfilePage() {
  return <ProfessionalPortfolio />;
}

import type { Metadata } from "next";

import ProfessionalPortfolioUpload from "@/modules/professional/ProfessionalPortfolioUpload";
import { PROFESSIONAL_PAGE_COPY } from "@/modules/professional/constants";

export const metadata: Metadata = {
  title: PROFESSIONAL_PAGE_COPY.portfolioUpload.metadataTitle,
};

export default function ProfessionalPortfolioUploadPage() {
  return <ProfessionalPortfolioUpload />;
}

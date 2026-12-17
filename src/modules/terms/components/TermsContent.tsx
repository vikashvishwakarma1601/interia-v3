import {
  TERMS_HERO,
  TERMS_SECTIONS,
  TERMS_TOC,
} from "@/modules/terms/constants";

import { LegalDocument } from "@/components/shared/legal-document/LegalDocument";

function TermsContent() {
  return (
    <LegalDocument
      title={TERMS_HERO.title}
      lastUpdated={TERMS_HERO.lastUpdated}
      tocLabel="Terms of service sections"
      toc={TERMS_TOC}
      sections={TERMS_SECTIONS}
    />
  );
}

TermsContent.displayName = "TermsContent";

export { TermsContent };

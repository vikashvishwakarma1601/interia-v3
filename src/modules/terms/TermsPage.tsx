import { TermsContent } from "@/modules/terms/components/TermsContent";

import { StaticPageHeader } from "@/components/shared/static-page-header/StaticPageHeader";

function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-cta-dark">
      <StaticPageHeader />
      <main>
        <TermsContent />
      </main>
    </div>
  );
}

TermsPage.displayName = "TermsPage";

export { TermsPage };

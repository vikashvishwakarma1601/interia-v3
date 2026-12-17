import { TermsContent } from "@/modules/terms/components/TermsContent";

import { Navbar } from "@/components/shared/navbar/navbar";

function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <TermsContent />
      </main>
    </div>
  );
}

TermsPage.displayName = "TermsPage";

export { TermsPage };

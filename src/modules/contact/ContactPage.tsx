import { ConnectionHubContent } from "@/modules/contact/components/ConnectionHubContent";

import { Navbar } from "@/components/shared/navbar/navbar";

function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <ConnectionHubContent />
      </main>
    </div>
  );
}

ContactPage.displayName = "ContactPage";

export { ContactPage };

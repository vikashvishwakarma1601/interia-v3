import { Suspense } from "react";

import DesignerProfilePage from "@/modules/designer/designerProfile/DesignerProfile";

interface PageProps {
  params: Promise<{ id: string }>;
}

function DesignerProfileFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <p className="text-sm text-muted-foreground">Loading profile…</p>
    </div>
  );
}

export default async function DesignerProfileRoute({ params }: PageProps) {
  const { id } = await params;
  return (
    <Suspense fallback={<DesignerProfileFallback />}>
      <DesignerProfilePage designerId={id} />
    </Suspense>
  );
}

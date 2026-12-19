"use client";
import { Button } from "@/components/ui";

export default function ProfessionalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex flex-1 flex-col items-start gap-4 rounded-2xl border border-outline-variant/60 bg-card p-6">
      <h1 className="font-sans text-xl font-semibold text-foreground">
        Something went wrong
      </h1>
      <p className="font-sans text-sm leading-5 text-muted-foreground">
        This studio page could not be loaded. Try again to restore the
        workspace.
      </p>
      <Button
        variant="plain"
        type="button"
        onClick={reset}
        className="rounded-full bg-primary px-5 py-2.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-primary-foreground hover:bg-primary-hover"
      >
        Try again
      </Button>
    </main>
  );
}

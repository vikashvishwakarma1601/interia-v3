import { cn } from "@/lib/utils";

function ArrowGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("block size-4", className)}
      aria-hidden
    >
      <path d="M7 17L17 7" />
      <path d="M8 7H17V16" />
    </svg>
  );
}

function ArrowSlide({ className }: { className?: string }) {
  return (
    <span
      className={cn("relative block size-4 overflow-hidden", className)}
      aria-hidden
    >
      <ArrowGlyph className="arrow-face absolute inset-0" />
      <ArrowGlyph className="arrow-face arrow-face-alt absolute inset-0" />
    </span>
  );
}

ArrowSlide.displayName = "ArrowSlide";

export { ArrowSlide };

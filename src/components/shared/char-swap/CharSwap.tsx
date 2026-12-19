import { cn } from "@/lib/utils";

interface CharSwapProps {
  text: string;
  className?: string;
}

function CharSwap({ text, className }: CharSwapProps) {
  return (
    <span className={cn("inline-flex", className)} aria-hidden>
      {Array.from(text).map((char, index) => {
        const glyph = char === " " ? "\u00A0" : char;
        const delay = `${index * 28}ms`;
        return (
          <span
            key={`${index}-${glyph}`}
            className="relative inline-block h-[1.25em] overflow-hidden leading-[1.25]"
          >
            <span
              className="char-face block"
              style={{ transitionDelay: delay }}
            >
              {glyph}
            </span>
            <span
              className="char-face char-face-alt absolute top-0 left-0 block"
              style={{ transitionDelay: delay }}
            >
              {glyph}
            </span>
          </span>
        );
      })}
    </span>
  );
}

CharSwap.displayName = "CharSwap";

export { CharSwap };

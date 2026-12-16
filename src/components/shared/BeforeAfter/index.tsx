import { useEffect, useRef, useState } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
  beforeImageAlt?: string;
  afterImageAlt?: string;
}

export default function BeforeAfter({
  beforeImage,
  afterImage,
  beforeImageAlt = "Before image",
  afterImageAlt = "After image",
}: BeforeAfterProps) {
  const [pos, setPos] = useState(42);
  const [drag, setDrag] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const update = (clientX: number) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos(Math.max(5, Math.min(95, ((clientX - r.left) / r.width) * 100)));
  };

  useEffect(() => {
    if (!drag) return;
    const mm = (e: MouseEvent) => update(e.clientX);
    const tm = (e: TouchEvent) => {
      e.preventDefault();
      update(e.touches[0].clientX);
    };
    const up = () => setDrag(false);
    window.addEventListener("mousemove", mm);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", tm, { passive: false });
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", mm);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", tm);
      window.removeEventListener("touchend", up);
    };
  }, [drag]);

  return (
    <div
      ref={ref}
      className="relative w-full h-[420px] md:h-[580px] overflow-hidden rounded-2xl select-none cursor-col-resize bg-muted"
    >
      <img
        src={afterImage}
        alt={afterImageAlt}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <img
        src={beforeImage}
        alt={beforeImageAlt}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      {/* Divider line + handle */}
      <div
        className="absolute inset-y-0 flex flex-col items-center"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <div className="w-px flex-1 bg-white/75" />
        <button
          className="w-12 h-12 rounded-full bg-white shadow-2xl flex items-center justify-center cursor-col-resize hover:scale-110 transition-transform z-10 shrink-0"
          onMouseDown={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onTouchStart={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
        >
          <div className="flex items-center gap-px">
            <ChevronLeft size={13} className="text-foreground/40" />
            <ChevronRight size={13} className="text-foreground/40" />
          </div>
        </button>
        <div className="w-px flex-1 bg-white/75" />
      </div>
      <span className="absolute top-5 left-5 px-3 py-1.5 bg-black/45 backdrop-blur-sm text-white text-[9.5px] font-bold tracking-[0.22em] rounded-full">
        BEFORE
      </span>
      <span className="absolute top-5 right-5 px-3 py-1.5 bg-black/45 backdrop-blur-sm text-white text-[9.5px] font-bold tracking-[0.22em] rounded-full">
        AFTER
      </span>
    </div>
  );
}

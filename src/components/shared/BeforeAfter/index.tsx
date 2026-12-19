"use client";

import { useEffect, useRef, useState } from "react";

import { ChevronLeft, ChevronRight } from "@/icons/lucide";
import Image from "next/image";

import { Button } from "@/components/ui";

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
      className="relative h-[420px] w-full cursor-col-resize select-none overflow-hidden rounded-panel bg-muted md:h-[580px]"
    >
      <Image
        src={afterImage}
        alt={afterImageAlt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 1200px"
      />
      <Image
        src={beforeImage}
        alt={beforeImageAlt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 1200px"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      {/* Divider line + handle */}
      <div
        className="absolute inset-y-0 flex flex-col items-center"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <div className="w-px flex-1 bg-card/75" />
        <Button
          variant="plain"
          className="z-10 flex size-12 shrink-0 cursor-col-resize items-center justify-center rounded-full border border-border bg-background text-foreground shadow-lift transition-transform duration-500 ease-decore hover:scale-105"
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
        </Button>
        <div className="w-px flex-1 bg-card/75" />
      </div>
      <span className="absolute top-5 left-5 rounded-full border border-primary-foreground/30 bg-overlay px-5 py-[9px] text-[0.6875rem] font-medium tracking-[0.04em] text-primary-foreground uppercase">
        BEFORE
      </span>
      <span className="absolute top-5 right-5 rounded-full border border-primary-foreground/30 bg-overlay px-5 py-[9px] text-[0.6875rem] font-medium tracking-[0.04em] text-primary-foreground uppercase">
        AFTER
      </span>
    </div>
  );
}

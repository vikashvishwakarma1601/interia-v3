import {
  HOMEPAGE_SERVICES,
  HOMEPAGE_TRUST_STRIP,
} from "@/modules/homepage/data/HomepageConstants";

function HomepageMarquee() {
  const items = [
    ...HOMEPAGE_SERVICES.tiles.map((tile) => tile.title),
    ...HOMEPAGE_TRUST_STRIP.map((item) => item.label),
  ];
  const loop = [...items, ...items];

  return (
    <section aria-label={items.join(", ")} className="overflow-hidden py-8">
      <div className="marquee-track flex w-max items-center">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center">
            <span className="font-display px-8 text-[1.75rem] tracking-[-0.02em] text-foreground/80 md:text-[2.25rem]">
              {item}
            </span>
            <span
              className="size-1.5 shrink-0 rounded-full bg-foreground/30"
              aria-hidden
            />
          </span>
        ))}
      </div>
    </section>
  );
}

HomepageMarquee.displayName = "HomepageMarquee";

export { HomepageMarquee };

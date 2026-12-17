"use client";

const badges = [
  {
    label: "BIDA LEVEL DESIGNER",
    color: "bg-muted text-muted-foreground border-border",
  },
  {
    label: "ASME COMPLIANT",
    color: "bg-success/10 text-success border-success/30",
  },
  {
    label: "CPR ART MASTERPIECE",
    color: "bg-amber-50 text-amber-700 border-amber-200",
  },
];

export function CertificationBadges() {
  return (
    <div className="flex flex-wrap gap-2">
      {badges.map((badge) => (
        <span
          key={badge.label}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${badge.color}`}
        >
          <span className="size-1.5 rounded-full bg-current opacity-50" />
          {badge.label}
        </span>
      ))}
    </div>
  );
}

"use client";

const badges = [
  {
    label: "BIDA LEVEL DESIGNER",
    color: "bg-slate-100 text-slate-600 border-slate-200",
  },
  {
    label: "ASME COMPLIANT",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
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

"use client";

import { Typography } from "@/components/ui";

const stats = [
  { label: "DOCUMENTS", value: "4 / 4", sublabel: "6 docs" },
  { label: "METHOD", value: "Digital ID", sublabel: "Biometric" },
  { label: "ESTIMATED", value: "~ 24h", sublabel: "Remaining" },
];

export function VerificationStats() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 bg-white p-4"
        >
          <Typography variant="overline" color="muted">
            {stat.label}
          </Typography>
          <Typography variant="headline4" color="default">
            {stat.value}
          </Typography>
          <Typography variant="caption" color="muted">
            {stat.sublabel}
          </Typography>
        </div>
      ))}
    </div>
  );
}

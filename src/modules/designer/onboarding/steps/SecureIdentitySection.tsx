"use client";

import {
  ShieldCheck,
  IdentificationBadge,
  Fingerprint,
} from "@phosphor-icons/react";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

const securityFeatures = [
  { icon: ShieldCheck, label: "SECURE BROWSER" },
  { icon: IdentificationBadge, label: "GOVERNMENT ID" },
  { icon: Fingerprint, label: "BIOMETRIC SCAN" },
];

export function SecureIdentitySection() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-foreground p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2">
        <Typography variant="headline4" color="inherit" className="text-white">
          Step 6: Secure Identity Verification
        </Typography>
        <Typography
          variant="bodySmall"
          color="inherit"
          className="max-w-lg text-muted-foreground/60"
        >
          To maintain the integrity of our professional network, a one-time
          identity verification is required. This enhances your credibility and
          gives you access to &quot;Verified-Only&quot; high-ticket contracts.
        </Typography>
        <div className="flex flex-wrap gap-2 pt-2">
          {securityFeatures.map((feature) => (
            <span
              key={feature.label}
              className="inline-flex items-center gap-1.5 rounded-full bg-card/10 px-3 py-1 text-xs font-medium text-white"
            >
              <Icon
                icon={feature.icon}
                size="xs"
                color="inherit"
                className="text-primary"
              />
              {feature.label}
            </span>
          ))}
        </div>
      </div>
      <Button variant="primary" className="shrink-0">
        Verify Identity
      </Button>
    </div>
  );
}

"use client";

import {
  Phone,
  Envelope,
  IdentificationCard,
  CloudArrowUp,
} from "@/icons/phosphor";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

export function IdentityContactSection() {
  return (
    <div className="flex flex-col gap-3">
      <Typography variant="headline4" color="default">
        Identity & Contact
      </Typography>

      <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
            <Icon
              icon={Phone}
              size="md"
              color="inherit"
              className="text-primary"
            />
          </div>
          <div>
            <Typography variant="bodySmallBold" color="default">
              Phone Number
            </Typography>
            <Typography variant="caption" color="muted">
              +1 (555) 234-5678
            </Typography>
          </div>
        </div>
        <Button
          variant="plain"
          type="button"
          className="cursor-pointer rounded-lg bg-success px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover"
        >
          Verify Now
        </Button>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-success/15">
            <Icon
              icon={Envelope}
              size="md"
              color="inherit"
              className="text-success"
            />
          </div>
          <div>
            <Typography variant="bodySmallBold" color="default">
              Email Address
            </Typography>
            <Typography variant="caption" color="muted">
              alex@example.com
            </Typography>
          </div>
        </div>
        <span className="rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold text-success">
          Verified
        </span>
      </div>

      <div className="rounded-xl border border-border bg-card p-4">
        <div className="mb-2 flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
            <Icon
              icon={IdentificationCard}
              size="md"
              color="inherit"
              className="text-blue-600"
            />
          </div>
          <div>
            <Typography variant="bodySmallBold" color="default">
              Government ID
            </Typography>
            <Typography variant="caption" color="muted">
              Upload a valid ID (Passport or Driver License)
            </Typography>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted py-4 transition-colors hover:border-primary/40">
          <Button
            variant="plain"
            type="button"
            className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-primary"
          >
            <Icon
              icon={CloudArrowUp}
              size="md"
              color="inherit"
              className="text-primary"
            />
            Upload
          </Button>
        </div>
      </div>
    </div>
  );
}

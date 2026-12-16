"use client";

import { Play } from "@phosphor-icons/react";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

export function HelpAndVideoSection() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <Typography variant="bodySmallBold" color="default" className="mb-2">
          Need help?
        </Typography>
        <Typography variant="caption" color="muted" className="mb-3">
          If you have questions about the verification process, our support team
          is ready to help.
        </Typography>
        <Button variant="outline" size="sm" className="mt-2" fullWidth>
          Contact Support
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-xl bg-slate-800">
        <div className="flex h-full min-h-40 items-center justify-center">
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-white/20">
              <Icon
                icon={Play}
                size="lg"
                color="inherit"
                className="text-white"
                weight="fill"
              />
            </div>
            <Typography
              variant="caption"
              color="inherit"
              className="text-white/80"
            >
              How to succeed on Interia
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
}

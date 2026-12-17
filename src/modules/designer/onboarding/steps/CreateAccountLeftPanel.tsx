"use client";

import { Typography } from "@/components/ui";

export function CreateAccountLeftPanel() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      <img
        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80"
        alt="Modern interior design"
        className="absolute inset-0 size-full object-cover"
      />

      <div className="relative z-10 flex flex-col gap-2 p-10 pt-12">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <Typography
              variant="overline"
              color="inherit"
              className="text-white"
              as="span"
            >
              A
            </Typography>
          </div>
          <Typography
            variant="subtitle2"
            color="inherit"
            className="text-white"
            as="span"
          >
            Interia
          </Typography>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-4 p-10 pb-12">
        <Typography variant="headline1" color="inherit" className="text-white">
          Design the future of
          <br />
          <span className="text-primary">living spaces.</span>
        </Typography>
        <Typography
          variant="body"
          color="inherit"
          className="max-w-sm text-white/80"
        >
          Join a global community of world-class interior designers. Share your
          vision, find your clients, and transform homes.
        </Typography>
        <div className="flex items-center gap-2 pt-2">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-bold text-muted-foreground"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <Typography
            variant="bodySmall"
            color="inherit"
            className="text-white/70"
          >
            Join 10,000+ designers
          </Typography>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";

import { Typography } from "@/components/ui/typography/typography";

export const LoginLeftPanel = () => {
  return (
    <div className="relative flex w-11/12 h-full flex-col justify-between overflow-hidden bg-primary/10 p-12">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent" />
      </div>

      <Link href="/">
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-xs font-black tracking-tight text-white">
              I
            </span>
          </div>

          <Typography
            variant="headline4"
            color="default"
            className="tracking-tight"
          >
            Interia
          </Typography>
        </div>
      </Link>

      <div className="relative z-10 flex flex-col gap-6">
        <Typography variant="display" color="default" className="max-w-md">
          Elevate your
          <br />
          living experience
        </Typography>
        <div className="max-w-md">
          <Typography variant="subtitle1" color="muted">
            Join our curated marketplace of minimalist furniture and premium
            home decor items.
          </Typography>
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-4">
        <div className="flex -space-x-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="size-10 rounded-full border-2 border-background bg-muted"
            />
          ))}
        </div>
        <Typography variant="bodySmallMedium" color="default">
          Trusted by 10k+ interior enthusiasts
        </Typography>
      </div>
    </div>
  );
};

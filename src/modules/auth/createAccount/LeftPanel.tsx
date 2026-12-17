import { Handshake, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui/typography/typography";

export const CreateAccountLeftPanel = () => {
  return (
    <div className="relative flex w-11/12 h-full flex-col justify-between overflow-hidden bg-primary/10 p-12">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-foreground via-foreground/85 to-primary/20" />
      </div>

      <Link href="/">
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-xs font-black tracking-tight text-white">
              I
            </span>
          </div>

          <Typography variant="headline4" className="text-white tracking-tight">
            Interia
          </Typography>
        </div>
      </Link>

      <div className="relative z-10 flex flex-col gap-2">
        <div className="mt-8 flex flex-col gap-6">
          <Typography variant="display" color="inherit" className="text-white">
            Transforming spaces,
            <br />
            one vision at a time.
          </Typography>
          <Typography
            variant="subtitle1"
            color="inherit"
            className="max-w-md text-muted-foreground/60"
          >
            Join the premier platform connecting visionary homeowners with elite
            interior designers.
          </Typography>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card/10">
            <Icon
              icon={ShieldCheck}
              size="md"
              color="inherit"
              className="text-white"
            />
          </div>
          <div>
            <Typography
              variant="bodySmallBold"
              color="inherit"
              className="text-white"
            >
              Vetted Professionals
            </Typography>
            <Typography
              variant="caption"
              color="inherit"
              className="text-muted-foreground"
            >
              Access a curated list of top-tier design talent.
            </Typography>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card/10">
            <Icon
              icon={Handshake}
              size="md"
              color="inherit"
              className="text-white"
            />
          </div>
          <div>
            <Typography
              variant="bodySmallBold"
              color="inherit"
              className="text-white"
            >
              Seamless Collaboration
            </Typography>
            <Typography
              variant="caption"
              color="inherit"
              className="text-muted-foreground"
            >
              Intuitive tools for every step of your project.
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
};

import * as React from "react";

import { ChartBar, MapPin } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { HOMEOWNER_REQUIREMENTS_PROCESS_COPY } from "@/mocks/homeowner-requirements";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface RequirementsProcessSectionProps {
  className?: string;
}

function RequirementsProcessSection({
  className,
}: RequirementsProcessSectionProps) {
  const { eyebrow, titleLines, body, imageUrl } =
    HOMEOWNER_REQUIREMENTS_PROCESS_COPY;

  return (
    <section
      className={cn(
        "mt-8 grid gap-10 rounded-2xl bg-background p-8 lg:grid-cols-2 lg:gap-12 lg:p-12",
        "bg-muted/50",
        className,
      )}
    >
      <div className="flex flex-col gap-4">
        <Typography
          variant="overline"
          color="primary"
          className="text-xs font-bold uppercase tracking-widest text-primary"
          as="p"
        >
          {eyebrow}
        </Typography>
        <Typography
          variant="headline2"
          color="default"
          className="text-balance text-3xl leading-tight text-foreground"
          as="h2"
        >
          {titleLines[0]}
          <br />
          {titleLines[1]}
        </Typography>
        <Typography
          variant="body"
          color="default"
          className="max-w-xl text-pretty text-muted-foreground "
          as="p"
        >
          {body.map((line, i) => (
            <React.Fragment key={line}>
              {line}
              {i < body.length - 1 ? <br /> : null}
            </React.Fragment>
          ))}
        </Typography>
        <div className="flex flex-wrap gap-4 pt-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 shadow-sm">
            <Icon
              icon={MapPin}
              iconVariant="lucide"
              size="sm"
              className="text-foreground"
            />
            <Typography
              variant="caption"
              className="font-bold uppercase tracking-tight text-foreground"
              as="span"
            >
              Curation
            </Typography>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 shadow-sm">
            <Icon
              icon={ChartBar}
              iconVariant="lucide"
              size="sm"
              className="text-foreground"
            />
            <Typography
              variant="caption"
              className="font-bold uppercase tracking-tight text-foreground"
              as="span"
            >
              Verification
            </Typography>
          </span>
        </div>
      </div>
      <div className="relative min-h-64 overflow-hidden rounded-xl shadow-xl lg:min-h-80">
        <Image
          src={imageUrl}
          alt=""
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
    </section>
  );
}

RequirementsProcessSection.displayName = "RequirementsProcessSection";

export { RequirementsProcessSection };

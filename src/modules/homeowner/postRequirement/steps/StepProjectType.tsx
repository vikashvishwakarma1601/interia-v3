"use client";

import * as React from "react";

import Image from "next/image";

import { cn } from "@/lib/utils";
import { PROJECT_TYPE_OPTIONS } from "@/modules/homeowner/postRequirement/constants";
import type { PostRequirementFormState } from "@/modules/homeowner/postRequirement/types";

import { Typography, Button } from "@/components/ui";

export interface StepProjectTypeProps {
  form: PostRequirementFormState;
  onSelectType: (id: string) => void;
}

function StepProjectType({ form, onSelectType }: StepProjectTypeProps) {
  const hero = PROJECT_TYPE_OPTIONS[0];
  const rest = PROJECT_TYPE_OPTIONS.slice(1);

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
        <Typography
          variant="overline"
          color="primary"
          className="text-[11px] font-normal uppercase tracking-[0.3em] text-primary"
          as="p"
        >
          The Digital Atelier
        </Typography>
        <div className="mt-6 max-w-3xl">
          <h2 className="font-sans text-4xl font-light leading-tight tracking-tight text-foreground md:text-6xl md:leading-none md:tracking-[-0.04em]">
            What are we{" "}
            <span className="font-serif italic text-primary/90">
              envisioning
            </span>
            <span className="font-sans not-italic"> today?</span>
          </h2>
        </div>
        <Typography
          variant="body"
          color="muted"
          className="mt-6 max-w-xl text-lg font-light leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed"
          as="p"
        >
          Every masterpiece begins with a single intention. Select the scope of
          your editorial journey to begin the curation process.
        </Typography>
      </section>

      <section className="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <Button
            variant="plain"
            type="button"
            onClick={() => onSelectType(hero.id)}
            className={cn(
              "group relative col-span-12 overflow-hidden rounded-2xl border border-border text-left shadow-sm md:col-span-8",
              "min-h-[280px] md:aspect-[16/10] md:min-h-0",
              form.projectTypeId === hero.id &&
                "ring-2 ring-primary ring-offset-2 ring-offset-white",
            )}
          >
            <Image
              src={hero.imageUrl}
              alt=""
              fill
              className="object-cover transition duration-300 group-hover:scale-[1.02]"
              sizes="(min-width: 768px) 60vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
            <div className="absolute bottom-0 left-0 flex max-w-md flex-col gap-2 p-8 text-white">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/70">
                {hero.eyebrow}
              </p>
              <p className="text-2xl font-bold tracking-tight md:text-3xl">
                {hero.title}
              </p>
            </div>
          </Button>

          <Button
            variant="plain"
            type="button"
            onClick={() => onSelectType(rest[0].id)}
            className={cn(
              "relative col-span-12 overflow-hidden rounded-2xl border border-border text-left shadow-sm md:col-span-4",
              "min-h-[220px] aspect-square md:min-h-0",
              form.projectTypeId === rest[0].id &&
                "ring-2 ring-primary ring-offset-2 ring-offset-white",
            )}
          >
            <Image
              src={rest[0].imageUrl}
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 768px) 30vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <p className="text-xl font-bold tracking-tight md:text-2xl">
                {rest[0].title}
              </p>
            </div>
          </Button>

          {rest.slice(1).map((opt) => (
            <Button
              variant="plain"
              key={opt.id}
              type="button"
              onClick={() => onSelectType(opt.id)}
              className={cn(
                "relative col-span-12 overflow-hidden rounded-2xl border border-border text-left shadow-sm md:col-span-4",
                "min-h-[200px] aspect-square md:min-h-0",
                form.projectTypeId === opt.id &&
                  "ring-2 ring-primary ring-offset-2 ring-offset-white",
              )}
            >
              <Image
                src={opt.imageUrl}
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 768px) 30vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <p className="text-xl font-bold tracking-tight md:text-2xl">
                  {opt.title}
                </p>
              </div>
            </Button>
          ))}
        </div>
      </section>
    </div>
  );
}

StepProjectType.displayName = "StepProjectType";

export { StepProjectType };

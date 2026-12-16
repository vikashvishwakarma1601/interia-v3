"use client";

import * as React from "react";

import { CaretDown } from "@phosphor-icons/react";
import { Accordion as RadixAccordion } from "radix-ui";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";

interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
  itemClassName?: string;
  contentTextClassName?: string;
}

function Accordion({
  items,
  className,
  itemClassName,
  contentTextClassName,
}: AccordionProps) {
  return (
    <RadixAccordion.Root
      type="single"
      collapsible
      className={cn("flex flex-col gap-3", className)}
    >
      {items.map((item) => (
        <RadixAccordion.Item
          key={item.id}
          value={item.id}
          className={cn(
            "overflow-hidden rounded-xl border bg-white transition-shadow data-[state=open]:shadow-md",
            itemClassName ?? "border-slate-200",
          )}
        >
          <RadixAccordion.Header>
            <RadixAccordion.Trigger className="group flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left text-base font-semibold text-foreground transition-colors hover:text-primary">
              {item.title}
              <Icon
                icon={CaretDown}
                size="md"
                color="inherit"
                className="shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180"
              />
            </RadixAccordion.Trigger>
          </RadixAccordion.Header>
          <RadixAccordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div
              className={cn(
                "px-6 pb-5 text-sm leading-relaxed text-slate-500",
                contentTextClassName,
              )}
            >
              {item.content}
            </div>
          </RadixAccordion.Content>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
}

Accordion.displayName = "Accordion";

export { Accordion };
export type { AccordionProps, AccordionItem };

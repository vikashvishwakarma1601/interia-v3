"use client";

import { Accordion as RadixAccordion } from "radix-ui";

import { cn } from "@/lib/utils";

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
  defaultValue?: string;
}

function Accordion({
  items,
  className,
  itemClassName,
  contentTextClassName,
  defaultValue,
}: AccordionProps) {
  return (
    <RadixAccordion.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className={cn("flex w-full flex-col gap-2", className)}
    >
      {items.map((item, index) => (
        <RadixAccordion.Item
          key={item.id}
          value={item.id}
          className={cn("border-0 bg-transparent", itemClassName)}
        >
          <RadixAccordion.Header>
            <RadixAccordion.Trigger className="group flex w-full cursor-pointer items-stretch gap-2 text-left">
              <span className="flex min-h-[76px] min-w-0 flex-1 items-center gap-3.5 rounded-[20px] bg-secondary px-6">
                <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-primary text-[0.6875rem] leading-none font-semibold tracking-[0.04em] text-primary-foreground">
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1 text-[1.25rem] leading-none font-medium tracking-[-0.02em] text-foreground md:text-[1.5rem]">
                  {item.title}
                </span>
              </span>
              <span className="flex w-[76px] shrink-0 items-center justify-center rounded-[20px] bg-secondary text-foreground">
                <span
                  className="relative size-4 transition-transform duration-500 ease-decore group-data-[state=open]:rotate-45"
                  aria-hidden
                >
                  <span className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 rounded-full bg-current" />
                  <span className="absolute top-0 left-1/2 h-4 w-0.5 -translate-x-1/2 rounded-full bg-current" />
                </span>
              </span>
            </RadixAccordion.Trigger>
          </RadixAccordion.Header>
          <RadixAccordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="pt-2">
              <div className="rounded-[20px] bg-secondary p-6">
                <p
                  className={cn(
                    "pl-9 text-base leading-[1.6] text-foreground/75",
                    contentTextClassName,
                  )}
                >
                  {item.content}
                </p>
              </div>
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

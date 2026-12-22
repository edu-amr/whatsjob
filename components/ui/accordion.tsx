"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({
  className,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b-[1.5px] border-line py-6 first:border-t-[1.5px]", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="m-0 flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group flex flex-1 cursor-pointer items-center justify-between gap-8 text-left font-display text-xl font-semibold focus-ring transition-colors duration-300 hover:text-forest",
          className,
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden
          className="relative size-6 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[state=open]:rotate-180"
        >
          <span className="absolute top-1/2 left-1/2 h-[1.5px] w-3.5 -translate-1/2 bg-current" />
          <span className="absolute top-1/2 left-1/2 h-[1.5px] w-3.5 -translate-1/2 rotate-90 bg-current transition-transform duration-500 group-data-[state=open]:rotate-0" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden data-[state=closed]:animate-shrink data-[state=open]:animate-expand"
      {...props}
    >
      <div className={cn("pt-4 text-ink-muted", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

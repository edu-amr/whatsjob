"use client";

import { Tabs as TabsPrimitive } from "radix-ui";
import { type ComponentProps, createContext, use } from "react";

import { cn } from "@/lib/cn";

const VARIANTS = {
  pill: {
    list: "gap-1 rounded-full border-2 border-line-soft bg-white p-1",
    trigger:
      "rounded-full px-6 py-3 data-[state=active]:bg-mint data-[state=active]:text-forest-dark data-[state=inactive]:hover:bg-mint-faint",
  },
  underline: {
    list: "gap-6 border-b-[1.5px] border-line",
    trigger:
      "-mb-[1.5px] border-b-2 border-transparent px-1 py-3 data-[state=active]:border-forest data-[state=active]:text-forest data-[state=inactive]:hover:border-line-strong",
  },
};

const VariantContext = createContext<keyof typeof VARIANTS>("pill");

export const Tabs = TabsPrimitive.Root;

export function TabsList({
  className,
  variant = "pill",
  ...props
}: ComponentProps<typeof TabsPrimitive.List> & { variant?: keyof typeof VARIANTS }) {
  return (
    <VariantContext value={variant}>
      <TabsPrimitive.List
        data-slot="tabs-list"
        className={cn("flex w-fit max-w-full overflow-x-auto", VARIANTS[variant].list, className)}
        {...props}
      />
    </VariantContext>
  );
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  const variant = use(VariantContext);

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "cursor-pointer font-medium whitespace-nowrap focus-ring transition-colors duration-300 focus-visible:-outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        VARIANTS[variant].trigger,
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("pt-5 focus-ring data-[state=active]:animate-fade-in", className)}
      {...props}
    />
  );
}

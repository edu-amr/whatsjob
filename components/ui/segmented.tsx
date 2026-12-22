"use client";

import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const SIZES = {
  sm: "text-sm *:min-h-8 *:px-3",
  md: "text-base *:min-h-10 *:px-4",
};

type SegmentedProps = ComponentProps<typeof RadioGroupPrimitive.Root> & {
  "aria-label": string;
  size?: keyof typeof SIZES;
} & ({ value: string } | { defaultValue: string });

export function Segmented({ className, size = "md", ...props }: SegmentedProps) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="segmented"
      orientation="horizontal"
      className={cn(
        "inline-flex max-w-full flex-wrap gap-1 rounded-2xl bg-line-soft p-1",
        SIZES[size],
        className,
      )}
      {...props}
    />
  );
}

export function SegmentedItem({
  className,
  ...props
}: ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="segmented-item"
      className={cn(
        "inline-flex flex-auto cursor-pointer items-center justify-center gap-2 rounded-xl font-medium text-ink-secondary focus-ring transition-all duration-200 hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-white data-[state=checked]:text-forest-dark data-[state=checked]:shadow-xs",
        className,
      )}
      {...props}
    />
  );
}

"use client";

import { Toggle as TogglePrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors duration-200 focus-ring disabled:cursor-not-allowed disabled:opacity-50";

const VARIANTS = {
  ghost: "rounded-xl hover:bg-mint-faint data-[state=on]:bg-mint data-[state=on]:text-forest-dark",
  outline:
    "rounded-full border-2 border-line-soft hover:border-line-strong data-[state=on]:border-forest data-[state=on]:bg-mint-soft data-[state=on]:text-forest-dark",
};

const SIZES = { sm: "h-9 min-w-9 px-3 text-sm", md: "h-11 min-w-11 px-4" };

export type ToggleStyle = { variant?: keyof typeof VARIANTS; size?: keyof typeof SIZES };

export function toggleStyles({ variant = "ghost", size = "md" }: ToggleStyle) {
  return cn(BASE, VARIANTS[variant], SIZES[size]);
}

export function Toggle({
  className,
  variant,
  size,
  ...props
}: ComponentProps<typeof TogglePrimitive.Root> & ToggleStyle) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleStyles({ variant, size }), className)}
      {...props}
    />
  );
}

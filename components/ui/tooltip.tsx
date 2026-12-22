"use client";

import { Tooltip as TooltipPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

const VARIANTS = {
  dark: "bg-ink text-white",
  soft: "bg-ink-secondary text-white",
};

export function TooltipContent({
  className,
  variant = "dark",
  sideOffset = 8,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content> & { variant?: keyof typeof VARIANTS }) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        collisionPadding={8}
        className={cn(
          "z-50 max-w-50 animate-fade-in rounded-lg px-2.5 py-2 text-xs shadow-raised",
          VARIANTS[variant],
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}

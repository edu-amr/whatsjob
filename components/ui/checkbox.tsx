"use client";

import { Checkbox as CheckboxPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { CHECK_CONTROL } from "./surface";

export function Checkbox({ className, ...props }: ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        CHECK_CONTROL,
        "group rounded-md data-[state=checked]:border-forest data-[state=checked]:bg-forest enabled:data-[state=checked]:border-forest enabled:data-[state=checked]:bg-forest data-[state=indeterminate]:border-forest data-[state=indeterminate]:bg-forest enabled:data-[state=indeterminate]:border-forest enabled:data-[state=indeterminate]:bg-forest",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="text-white">
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden>
          <path
            d="M3 8.5 6.5 12 13 4.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-data-[state=indeterminate]:hidden"
          />
          <path
            d="M3.5 8h9"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="hidden group-data-[state=indeterminate]:block"
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

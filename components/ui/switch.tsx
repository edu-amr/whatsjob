"use client";

import { Switch as SwitchPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const SIZES = {
  sm: { track: "h-6 w-11", thumb: "size-5 data-[state=checked]:translate-x-5" },
  md: { track: "h-9 w-17", thumb: "size-8 data-[state=checked]:translate-x-8" },
};

type SwitchProps = ComponentProps<typeof SwitchPrimitive.Root> & { size?: keyof typeof SIZES };

export function Switch({ className, size = "md", ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center rounded-full bg-line-strong p-0.5 focus-ring transition-colors duration-200 enabled:hover:bg-ink-muted disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-forest enabled:data-[state=checked]:hover:bg-forest-dark",
        SIZES[size].track,
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "block rounded-full bg-white shadow-xs transition-transform duration-200",
          SIZES[size].thumb,
        )}
      />
    </SwitchPrimitive.Root>
  );
}

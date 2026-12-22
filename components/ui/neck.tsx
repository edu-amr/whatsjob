import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export function Neck({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      data-slot="neck"
      aria-hidden
      viewBox="0 0 52 60"
      preserveAspectRatio="none"
      className={cn("-z-10 -mx-5 w-13 shrink-0 self-stretch fill-current", className)}
      {...props}
    >
      <path d="M0 0C18 0 16 14 26 14S34 0 52 0V60C34 60 36 46 26 46S18 60 0 60Z" />
    </svg>
  );
}

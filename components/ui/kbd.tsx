import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-b-2 border-line bg-white px-1.5 font-sans text-xs font-medium",
        className,
      )}
      {...props}
    />
  );
}

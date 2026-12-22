import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn(
        "animate-shimmer rounded-lg bg-linear-to-r from-line-soft via-mint-faint to-line-soft bg-[length:200%_100%]",
        className,
      )}
      {...props}
    />
  );
}

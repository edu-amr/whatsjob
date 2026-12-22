import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const VARIANTS = {
  mint: "bg-mint text-ink",
  soft: "bg-mint-soft text-ink",
  forest: "bg-forest text-white",
  accent: "bg-accent-strong text-white",
  pale: "bg-accent-soft text-ink",
  dark: "bg-ink text-white",
  outline: "bg-white text-ink ring-1 ring-line ring-inset",
  highlight:
    "bg-linear-to-r from-sky-faint to-accent-faint text-ink ring-1 ring-accent-soft ring-inset",
  danger: "bg-danger-soft text-danger",
};

const SHAPES = {
  pill: "rounded-full px-3 py-1",
  rounded: "rounded-md px-2.5 py-0.5",
};

type BadgeProps = ComponentProps<"span"> & {
  variant?: keyof typeof VARIANTS;
  shape?: keyof typeof SHAPES;
};

export function Badge({ className, variant = "mint", shape = "pill", ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex w-fit items-center gap-1 text-sm font-medium whitespace-nowrap",
        VARIANTS[variant],
        SHAPES[shape],
        className,
      )}
      {...props}
    />
  );
}

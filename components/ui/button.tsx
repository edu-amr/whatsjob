import { Slot } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const BASE =
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none";
const SIZES = { md: "h-11 px-5 text-[15px]", lg: "h-14 px-8 text-lg", icon: "size-11" };
const TONES = {
  primary: "bg-ink text-white hover:bg-ink/90",
  accent: "bg-lime text-ink hover:brightness-95",
  outline: "border border-ink/20 text-ink hover:bg-lime/20",
};

type ButtonProps = ComponentProps<"button"> & {
  size?: keyof typeof SIZES;
  tone?: keyof typeof TONES;
  asChild?: boolean;
};

export function Button({
  className,
  size = "md",
  tone = "primary",
  asChild = false,
  type = "button",
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";

  return (
    <Component
      type={asChild ? undefined : type}
      className={cn(BASE, SIZES[size], TONES[tone], className)}
      {...props}
    />
  );
}

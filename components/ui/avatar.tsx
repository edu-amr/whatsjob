"use client";

import { Avatar as AvatarPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const SIZES = { sm: "size-8 text-xs", md: "size-11 text-sm", lg: "size-16 text-lg" };

export function Avatar({
  className,
  size = "md",
  ...props
}: ComponentProps<typeof AvatarPrimitive.Root> & { size?: keyof typeof SIZES }) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn("relative flex shrink-0 overflow-hidden rounded-full", SIZES[size], className)}
      {...props}
    />
  );
}

export function AvatarImage({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Image>) {
  return <AvatarPrimitive.Image className={cn("size-full object-cover", className)} {...props} />;
}

export function AvatarFallback({
  className,
  ...props
}: ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      className={cn(
        "flex size-full items-center justify-center bg-accent-soft font-semibold",
        className,
      )}
      {...props}
    />
  );
}

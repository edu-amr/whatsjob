"use client";

import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import { type ComponentProps, createContext, use } from "react";

import { cn } from "@/lib/cn";

import { type ToggleStyle, toggleStyles } from "./toggle";

const StyleContext = createContext<ToggleStyle>({});

export function ToggleGroup({
  className,
  variant,
  size,
  ...props
}: ComponentProps<typeof ToggleGroupPrimitive.Root> & ToggleStyle) {
  return (
    <StyleContext value={{ variant, size }}>
      <ToggleGroupPrimitive.Root
        data-slot="toggle-group"
        className={cn("flex flex-wrap items-center gap-2", className)}
        {...props}
      />
    </StyleContext>
  );
}

export function ToggleGroupItem({
  className,
  ...props
}: ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  const style = use(StyleContext);

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(toggleStyles(style), className)}
      {...props}
    />
  );
}

"use client";

import { AltArrowDownIcon } from "@solar-icons/react/linear";
import { NavigationMenu as NavPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { POPOVER_SURFACE } from "./surface";

const LINK =
  "flex cursor-pointer items-center gap-1 rounded-xl px-3 py-1 font-medium transition-colors duration-200 focus-ring hover:bg-accent-soft data-[state=open]:bg-accent-soft";

export const NavigationMenuItem = NavPrimitive.Item;

export function NavigationMenu({
  className,
  children,
  ...props
}: ComponentProps<typeof NavPrimitive.Root>) {
  return (
    <NavPrimitive.Root data-slot="navigation-menu" className={cn("relative", className)} {...props}>
      {children}
    </NavPrimitive.Root>
  );
}

export function NavigationMenuList({
  className,
  ...props
}: ComponentProps<typeof NavPrimitive.List>) {
  return <NavPrimitive.List className={cn("flex items-center gap-1", className)} {...props} />;
}

export function NavigationMenuLink({
  className,
  ...props
}: ComponentProps<typeof NavPrimitive.Link>) {
  return <NavPrimitive.Link className={cn(LINK, className)} {...props} />;
}

export function NavigationMenuTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof NavPrimitive.Trigger>) {
  return (
    <NavPrimitive.Trigger className={cn(LINK, "group", className)} {...props}>
      {children}
      <AltArrowDownIcon
        size={16}
        aria-hidden
        className="transition-transform duration-200 group-data-[state=open]:rotate-180"
      />
    </NavPrimitive.Trigger>
  );
}

export function NavigationMenuContent({
  className,
  ...props
}: ComponentProps<typeof NavPrimitive.Content>) {
  return (
    <NavPrimitive.Content
      className={cn(
        POPOVER_SURFACE,
        "absolute top-full left-0 mt-3 w-max rounded-3xl p-3 [&_a]:py-2.5",
        className,
      )}
      {...props}
    />
  );
}

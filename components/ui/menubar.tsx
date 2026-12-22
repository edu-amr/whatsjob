"use client";

import { Menubar as MenubarPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { MENU_ITEM, MENU_SEPARATOR, MENU_SURFACE } from "./surface";

export const MenubarMenu = MenubarPrimitive.Menu;

export function Menubar({ className, ...props }: ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn(
        "flex w-fit items-center gap-1 rounded-[1.25rem] border border-line bg-white p-2",
        className,
      )}
      {...props}
    />
  );
}

export function MenubarTrigger({
  className,
  ...props
}: ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger
      className={cn(
        "cursor-pointer rounded-xl px-3 py-1 text-sm font-medium transition-colors duration-200 outline-none select-none data-[highlighted]:bg-accent-soft data-[state=open]:bg-accent-soft",
        className,
      )}
      {...props}
    />
  );
}

export function MenubarContent({
  className,
  ...props
}: ComponentProps<typeof MenubarPrimitive.Content>) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        align="start"
        sideOffset={8}
        className={cn(MENU_SURFACE, className)}
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
}

export function MenubarItem({ className, ...props }: ComponentProps<typeof MenubarPrimitive.Item>) {
  return <MenubarPrimitive.Item className={cn(MENU_ITEM, className)} {...props} />;
}

export function MenubarSeparator({
  className,
  ...props
}: ComponentProps<typeof MenubarPrimitive.Separator>) {
  return <MenubarPrimitive.Separator className={cn(MENU_SEPARATOR, className)} {...props} />;
}

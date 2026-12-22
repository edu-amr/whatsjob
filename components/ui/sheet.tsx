"use client";

import { CloseIcon } from "@solar-icons/react/linear";
import { Dialog as SheetPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { OVERLAY } from "./surface";

export const Sheet = SheetPrimitive.Root;
export const SheetTrigger = SheetPrimitive.Trigger;
export const SheetClose = SheetPrimitive.Close;

const SIDES = {
  right: "inset-y-0 right-0 w-[calc(100%-2.5rem)] max-w-md rounded-l-3xl [--sheet-from:100%_0]",
  left: "inset-y-0 left-0 w-[calc(100%-2.5rem)] max-w-md rounded-r-3xl [--sheet-from:-100%_0]",
  top: "inset-x-0 top-0 max-h-[85dvh] rounded-b-3xl [--sheet-from:0_-100%]",
  bottom: "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-3xl [--sheet-from:0_100%]",
};

type SheetContentProps = ComponentProps<typeof SheetPrimitive.Content> & {
  title: string;
  side?: keyof typeof SIDES;
};

export function SheetContent({
  className,
  title,
  side = "right",
  children,
  ...props
}: SheetContentProps) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay className={OVERLAY} />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        aria-describedby={undefined}
        className={cn(
          "fixed z-50 flex flex-col gap-6 overflow-y-auto bg-white p-6 shadow-popover outline-none data-[state=closed]:animate-sheet-out data-[state=open]:animate-sheet-in",
          SIDES[side],
          className,
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-4">
          <SheetPrimitive.Title className="font-display text-xl font-semibold">
            {title}
          </SheetPrimitive.Title>
          <SheetPrimitive.Close
            aria-label="Fechar"
            className="cursor-pointer rounded-xl border-2 border-ink p-2 focus-ring transition-colors hover:bg-mint-faint"
          >
            <CloseIcon size={20} />
          </SheetPrimitive.Close>
        </div>
        {children}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}

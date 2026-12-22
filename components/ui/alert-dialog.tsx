"use client";

import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { buttonStyles, type ButtonVariant } from "./button";
import { OVERLAY } from "./surface";

export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;

export function AlertDialogContent({
  className,
  title,
  description,
  children,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Content> & { title: string; description: string }) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Overlay className={OVERLAY} />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-1/2 flex-col gap-4 rounded-2xl bg-white p-6 text-center shadow-popover outline-none data-[state=closed]:animate-pop-out data-[state=open]:animate-dialog-in",
          className,
        )}
        {...props}
      >
        <AlertDialogPrimitive.Title className="font-display text-2xl font-semibold">
          {title}
        </AlertDialogPrimitive.Title>
        <AlertDialogPrimitive.Description className="text-ink-muted">
          {description}
        </AlertDialogPrimitive.Description>
        <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
          {children}
        </div>
      </AlertDialogPrimitive.Content>
    </AlertDialogPrimitive.Portal>
  );
}

export function AlertDialogCancel({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Cancel>) {
  return (
    <AlertDialogPrimitive.Cancel className={cn(buttonStyles("secondary"), className)} {...props} />
  );
}

export function AlertDialogAction({
  className,
  variant = "primary",
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Action> & { variant?: ButtonVariant }) {
  return (
    <AlertDialogPrimitive.Action className={cn(buttonStyles(variant), className)} {...props} />
  );
}

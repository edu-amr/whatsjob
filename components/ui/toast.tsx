"use client";

import { CloseIcon } from "@solar-icons/react/linear";
import { Toast as ToastPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export const ToastProvider = ToastPrimitive.Provider;

const VARIANTS = {
  neutral: "border-ink bg-white",
  success: "border-forest bg-mint-soft",
  danger: "border-danger bg-danger-soft",
};

export function ToastViewport({
  className,
  ...props
}: ComponentProps<typeof ToastPrimitive.Viewport>) {
  return (
    <ToastPrimitive.Viewport
      className={cn(
        "fixed right-0 bottom-0 z-60 flex w-full max-w-sm flex-col gap-3 p-4 outline-none",
        className,
      )}
      {...props}
    />
  );
}

type ToastProps = ComponentProps<typeof ToastPrimitive.Root> & {
  title: string;
  description?: string;
  variant?: keyof typeof VARIANTS;
};

export function Toast({
  className,
  title,
  description,
  variant = "neutral",
  ...props
}: ToastProps) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        "flex items-start justify-between gap-4 rounded-2xl border-2 p-4 shadow-raised data-[state=closed]:animate-fade-out data-[state=open]:animate-pop-in",
        VARIANTS[variant],
        className,
      )}
      {...props}
    >
      <div>
        <ToastPrimitive.Title className="font-semibold">{title}</ToastPrimitive.Title>
        {description && (
          <ToastPrimitive.Description className="text-sm text-ink-secondary">
            {description}
          </ToastPrimitive.Description>
        )}
      </div>
      <ToastPrimitive.Close
        aria-label="Fechar aviso"
        className="cursor-pointer rounded-full p-1 focus-ring hover:bg-black/5"
      >
        <CloseIcon size={16} />
      </ToastPrimitive.Close>
    </ToastPrimitive.Root>
  );
}

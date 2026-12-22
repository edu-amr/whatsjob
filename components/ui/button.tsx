import { Slot } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { Spinner } from "./spinner";

const BASE =
  "inline-flex max-w-full shrink-0 cursor-pointer items-center justify-center gap-2 border-2 font-medium whitespace-nowrap transition-all duration-500 focus-ring disabled:pointer-events-none disabled:opacity-50";

const GLOSSY = "shadow-glossy active:shadow-pressed disabled:shadow-none";

const VARIANTS = {
  primary: `${GLOSSY} border-ink bg-ink text-white`,
  brand: `${GLOSSY} border-button-brand bg-button-brand text-white`,
  mint: `${GLOSSY} border-button-mint bg-button-mint text-button-mint-ink`,
  danger: `${GLOSSY} border-danger bg-danger text-white`,
  secondary:
    "border-ink text-ink shadow-xs hover:bg-mint-faint hover:shadow-[0_0_0_1px_var(--color-ink),0_2px_4px_0_rgb(27_27_27/0.1),0_4px_8px_0_rgb(27_27_27/0.14)]",
  ghost: "border-transparent text-ink hover:bg-mint-faint hover:shadow-xs",
  link: "border-transparent text-forest underline-offset-4 hover:underline",
};

const SIZES = {
  sm: "min-h-10 rounded-xl px-4 text-sm",
  md: "min-h-12 rounded-xl px-6 text-base",
  lg: "min-h-17 rounded-2xl px-8 text-xl",
  "icon-sm": "size-10 rounded-xl",
  icon: "size-12 rounded-xl",
};

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

export function buttonStyles(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return cn(BASE, VARIANTS[variant], SIZES[size]);
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  asChild?: boolean;
};

export function Button({
  className,
  variant,
  size,
  loading = false,
  asChild = false,
  type = "button",
  disabled,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonStyles(variant, size), className);

  if (asChild) {
    return (
      <Slot.Root data-slot="button" className={classes} {...props}>
        {children}
      </Slot.Root>
    );
  }

  return (
    <button
      data-slot="button"
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner className="size-5" />}
      {children}
    </button>
  );
}

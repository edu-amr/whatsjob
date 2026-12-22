import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const TONES = {
  success: "bg-accent ring-accent-soft",
  info: "bg-lilac ring-lilac-soft",
  danger: "bg-danger ring-danger-soft",
  neutral: "bg-line-strong ring-line-soft",
};

type StatusDotProps = Omit<ComponentProps<"span">, "children"> & {
  tone?: keyof typeof TONES;
  label: string;
  showLabel?: boolean;
};

export function StatusDot({
  className,
  tone = "success",
  label,
  showLabel = false,
  ...props
}: StatusDotProps) {
  return (
    <span
      data-slot="status-dot"
      className={cn("inline-flex items-center gap-2 text-sm", className)}
      {...props}
    >
      <span aria-hidden className={cn("m-0.5 size-2 shrink-0 rounded-full ring-3", TONES[tone])} />
      <span className={cn(!showLabel && "sr-only")}>{label}</span>
    </span>
  );
}

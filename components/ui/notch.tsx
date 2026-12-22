import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const CORNERS = {
  "top-left":
    "top-0 left-0 rounded-br-(--r) pr-3 pb-3 [--at:100%_100%] before:top-0 before:left-full after:top-full after:left-0",
  "top-right":
    "top-0 right-0 rounded-bl-(--r) pb-3 pl-3 [--at:0_100%] before:top-0 before:right-full after:top-full after:right-0",
  "bottom-left":
    "bottom-0 left-0 rounded-tr-(--r) pt-3 pr-3 [--at:100%_0] before:bottom-0 before:left-full after:bottom-full after:left-0",
  "bottom-right":
    "right-0 bottom-0 rounded-tl-(--r) pt-3 pl-3 [--at:0_0] before:right-full before:bottom-0 after:right-0 after:bottom-full",
};

const FILLETS =
  "[--fillet:radial-gradient(circle_at_var(--at),transparent_var(--r),var(--notch,white)_calc(var(--r)+0.5px))] before:absolute before:size-(--r) before:bg-(image:--fillet) after:absolute after:size-(--r) after:bg-(image:--fillet)";

type NotchProps = ComponentProps<"div"> & { corner: keyof typeof CORNERS };

export function Notch({ corner, className, ...props }: NotchProps) {
  return (
    <div
      data-slot="notch"
      className={cn(
        "absolute z-10 bg-(--notch,white) [--r:1.5rem] before:content-[''] after:content-['']",
        FILLETS,
        CORNERS[corner],
        className,
      )}
      {...props}
    />
  );
}

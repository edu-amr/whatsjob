import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { FIELD } from "./surface";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(FIELD, "field-sizing-content min-h-28 px-5 py-3", className)}
      {...props}
    />
  );
}

import { type ComponentProps, useId } from "react";

import { cn } from "@/lib/cn";

import { FIELD } from "./surface";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input data-slot="input" className={cn(FIELD, "h-12 px-5", className)} {...props} />;
}

export function FloatingInput({
  className,
  label,
  id,
  ...props
}: ComponentProps<"input"> & { label: string }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div data-slot="floating-input" className="relative mt-2.5">
      <Input id={inputId} {...props} placeholder=" " className={cn("peer", className)} />
      <label
        htmlFor={inputId}
        className="pointer-events-none absolute -top-2.5 left-3 rounded bg-white px-1 text-sm transition-all duration-150 peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-base peer-placeholder-shown:text-ink-muted peer-focus:-top-2.5 peer-focus:bg-white peer-focus:text-sm peer-focus:text-ink"
      >
        {label}
      </label>
    </div>
  );
}

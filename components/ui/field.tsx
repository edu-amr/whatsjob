import { Slot } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { Label } from "./label";

type FieldProps = ComponentProps<"div"> & {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
};

export function Field({ className, label, htmlFor, hint, error, children, ...props }: FieldProps) {
  const message = error || hint;
  const messageId = `${htmlFor}-message`;

  return (
    <div data-slot="field" className={cn("flex flex-col gap-2", className)} {...props}>
      <Label htmlFor={htmlFor} className="ml-3">
        {label}
      </Label>
      {message ? (
        <Slot.Root aria-describedby={messageId} aria-invalid={error ? true : undefined}>
          {children}
        </Slot.Root>
      ) : (
        children
      )}
      {message && (
        <p id={messageId} className={cn("ml-3 text-sm", error ? "text-danger" : "text-ink-muted")}>
          {message}
        </p>
      )}
    </div>
  );
}

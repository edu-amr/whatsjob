import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Neck } from "./neck";

type SectionTagProps = ComponentProps<"span"> & { icon: ReactNode };

export function SectionTag({ icon, className, children, ...props }: SectionTagProps) {
  return (
    <span
      data-slot="section-tag"
      className={cn("isolate inline-flex h-10 items-stretch text-mint", className)}
      {...props}
    >
      <span className="flex items-center rounded-full bg-current px-5">
        <span className="text-sm font-semibold text-forest-dark">{children}</span>
      </span>
      <Neck />
      <span className="grid w-10 place-items-center rounded-full bg-current">
        <span className="text-forest-dark">{icon}</span>
      </span>
    </span>
  );
}

import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6">
      <h2 className="border-b-[1.5px] border-line pb-3 text-2xl">{title}</h2>
      <div className="grid items-start gap-6 md:grid-cols-2">{children}</div>
    </section>
  );
}

type ExampleProps = { name: string; wide?: boolean; className?: string; children: ReactNode };

export function Example({ name, wide = false, className, children }: ExampleProps) {
  return (
    <div
      data-example={name}
      className={cn(
        "flex min-w-0 flex-col gap-4 rounded-2xl border-2 border-line-soft p-5",
        wide && "md:col-span-2",
      )}
    >
      <h3 className="text-sm text-ink-muted">{name}</h3>
      <div className={cn("flex min-w-0 flex-wrap items-center gap-3", className)}>{children}</div>
    </div>
  );
}

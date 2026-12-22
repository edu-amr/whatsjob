import { AltArrowRightIcon } from "@solar-icons/react/linear";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export function Breadcrumb(props: ComponentProps<"nav">) {
  return <nav data-slot="breadcrumb" aria-label="Você está em" {...props} />;
}

export function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
  return <ol className={cn("flex flex-wrap items-center gap-2 text-sm", className)} {...props} />;
}

export function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
  return <li className={cn("flex min-w-0 items-center gap-2", className)} {...props} />;
}

export function BreadcrumbLink({
  className,
  asChild = false,
  ...props
}: ComponentProps<"a"> & { asChild?: boolean }) {
  const Component = asChild ? Slot.Root : "a";

  return (
    <Component
      className={cn(
        "rounded text-ink-muted focus-ring transition-colors hover:text-forest hover:underline",
        className,
      )}
      {...props}
    />
  );
}

export function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      aria-current="page"
      className={cn("max-w-48 truncate text-forest", className)}
      {...props}
    />
  );
}

export function BreadcrumbSeparator() {
  return <AltArrowRightIcon size={14} aria-hidden className="shrink-0 text-line-strong" />;
}

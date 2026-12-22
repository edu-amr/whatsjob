import { Children, type ComponentProps } from "react";

import { cn } from "@/lib/cn";

export function AnimatedList({
  visible,
  className,
  children,
  ...props
}: ComponentProps<"ul"> & { visible: number }) {
  const items = Children.toArray(children);

  return (
    <ul data-slot="animated-list" className={cn("flex flex-col", className)} {...props}>
      {items
        .map((item, index) => (
          <li
            key={index}
            aria-hidden={index >= visible || undefined}
            className={cn(
              "grid grid-cols-[minmax(0,1fr)] transition-all duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]",
              index < visible
                ? "scale-100 grid-rows-[1fr] opacity-100"
                : "scale-75 grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="min-h-0 min-w-0">{item}</div>
          </li>
        ))
        .reverse()}
    </ul>
  );
}

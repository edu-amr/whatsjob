import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const ORIENTATIONS = {
  horizontal: "*:not-first:-ml-0.5 *:not-first:rounded-l-none *:not-last:rounded-r-none",
  vertical: "flex-col *:not-first:-mt-0.5 *:not-first:rounded-t-none *:not-last:rounded-b-none",
};

type ButtonGroupProps = ComponentProps<"div"> & {
  orientation?: keyof typeof ORIENTATIONS;
};

export function ButtonGroup({ className, orientation = "horizontal", ...props }: ButtonGroupProps) {
  return (
    <div
      data-slot="button-group"
      data-orientation={orientation}
      role="group"
      className={cn(
        "isolate inline-flex max-w-full *:min-w-0 *:shrink *:whitespace-normal *:focus-visible:relative *:focus-visible:z-10",
        ORIENTATIONS[orientation],
        className,
      )}
      {...props}
    />
  );
}

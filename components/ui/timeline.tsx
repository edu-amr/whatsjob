import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

export function Timeline({ className, ...props }: ComponentProps<"ol">) {
  return <ol data-slot="timeline" className={cn("flex w-full flex-col", className)} {...props} />;
}

type TimelineItemProps = Omit<ComponentProps<"li">, "title"> & {
  title: ReactNode;
  time?: ReactNode;
  dateTime?: string;
  marker?: ReactNode;
};

export function TimelineItem({
  className,
  title,
  time,
  dateTime,
  marker,
  children,
  ...props
}: TimelineItemProps) {
  return (
    <li data-slot="timeline-item" className={cn("group flex gap-3", className)} {...props}>
      <div aria-hidden className="flex flex-col items-center">
        <span
          data-slot="timeline-marker"
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-mint text-forest"
        >
          {marker ?? <span className="size-2.5 rounded-full bg-forest" />}
        </span>
        <span className="my-1 w-0.5 flex-1 bg-line-soft group-last:hidden" />
      </div>
      <div className="min-w-0 flex-1 pt-1.5 pb-6 group-last:pb-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <p data-slot="timeline-title" className="font-semibold">
            {title}
          </p>
          {time && (
            <time data-slot="timeline-time" dateTime={dateTime} className="text-xs text-ink-muted">
              {time}
            </time>
          )}
        </div>
        {children && (
          <div data-slot="timeline-description" className="mt-1 text-sm text-ink-secondary">
            {children}
          </div>
        )}
      </div>
    </li>
  );
}

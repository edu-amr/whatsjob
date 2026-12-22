import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

type EmptyStateProps = Omit<ComponentProps<"div">, "title"> & {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
};

export function EmptyState({
  className,
  icon,
  title,
  description,
  actions,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn("flex w-full flex-col items-center gap-3 px-4 py-10 text-center", className)}
      {...props}
    >
      {icon && (
        <span
          data-slot="empty-state-icon"
          aria-hidden
          className="flex size-14 items-center justify-center rounded-2xl bg-mint text-forest"
        >
          {icon}
        </span>
      )}
      <h3 data-slot="empty-state-title" className="text-xl leading-6">
        {title}
      </h3>
      {description && (
        <p data-slot="empty-state-description" className="max-w-sm text-sm text-ink-muted">
          {description}
        </p>
      )}
      {actions && (
        <div
          data-slot="empty-state-actions"
          className="mt-2 flex flex-wrap items-center justify-center gap-3"
        >
          {actions}
        </div>
      )}
    </div>
  );
}

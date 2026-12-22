import { ArrowRightDownIcon, ArrowRightUpIcon } from "@solar-icons/react/linear";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

type StatCardProps = ComponentProps<"div"> & {
  label: string;
  value: string;
  delta?: number;
  trend?: number[];
};

function sparkline(values: number[]) {
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;

  return values
    .map(
      (value, index) =>
        `${(index / (values.length - 1)) * 100},${30 - ((value - min) / range) * 28}`,
    )
    .join(" ");
}

export function StatCard({ label, value, delta, trend, className, ...props }: StatCardProps) {
  const rising = (delta ?? 0) >= 0;
  const DeltaIcon = rising ? ArrowRightUpIcon : ArrowRightDownIcon;

  return (
    <div
      data-slot="stat-card"
      className={cn("min-w-0 rounded-2xl border border-line-soft bg-white p-5", className)}
      {...props}
    >
      <p className="text-sm text-ink-muted">{label}</p>
      <p className="mt-1 font-display text-3xl font-semibold">{value}</p>
      {delta !== undefined && (
        <p
          className={cn(
            "mt-1 flex items-center gap-1 text-sm font-medium",
            rising ? "text-forest" : "text-danger",
          )}
        >
          <DeltaIcon size={16} aria-hidden />
          {rising ? "+" : ""}
          {delta.toLocaleString("pt-BR")}%
          <span className="font-normal text-ink-muted">na semana</span>
        </p>
      )}
      {trend && trend.length > 1 && (
        <svg
          aria-hidden
          viewBox="0 0 100 32"
          preserveAspectRatio="none"
          className="mt-3 h-10 w-full"
        >
          <polyline
            points={sparkline(trend)}
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
            strokeLinecap="round"
            className="fill-none stroke-chart-1"
          />
        </svg>
      )}
    </div>
  );
}

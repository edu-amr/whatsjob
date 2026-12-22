"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";

import { CHART_COLORS, formatNumber } from "./chart";

type DonutChartProps = {
  data: { label: string; value: number }[];
  totalLabel?: string;
  format?: (value: number) => string;
  className?: string;
};

const RADIUS = 42;
const LENGTH = 2 * Math.PI * RADIUS;
const GAP = 1.5;

export function DonutChart({
  data,
  totalLabel = "Total",
  format = formatNumber,
  className,
}: DonutChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const slices = data.map((item, index) => ({
    ...item,
    share: total ? item.value / total : 0,
    start: data.slice(0, index).reduce((sum, previous) => sum + previous.value, 0) / (total || 1),
  }));
  const shown = active === null ? null : slices[active];

  return (
    <div
      data-slot="donut-chart"
      className={cn("flex flex-wrap items-center justify-center gap-6", className)}
    >
      <div className="relative size-44 shrink-0">
        <svg viewBox="0 0 100 100" aria-hidden className="size-full -rotate-90">
          {slices.map((slice, index) => (
            <circle
              key={slice.label}
              cx={50}
              cy={50}
              r={RADIUS}
              strokeWidth={active === index ? 15 : 12}
              strokeDasharray={`${Math.max(0, slice.share * LENGTH - GAP)} ${LENGTH}`}
              strokeDashoffset={-slice.start * LENGTH}
              onPointerEnter={() => setActive(index)}
              onPointerLeave={() => setActive(null)}
              className={cn("fill-none transition-all", CHART_COLORS[index].stroke)}
            />
          ))}
        </svg>
        <p className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-3xl font-semibold tabular-nums">
            {format(shown?.value ?? total)}
          </span>
          <span className="text-xs text-ink-muted">{shown?.label ?? totalLabel}</span>
        </p>
      </div>
      <ul className="min-w-44 flex-1">
        {slices.map((slice, index) => (
          <li key={slice.label}>
            <button
              type="button"
              onPointerEnter={() => setActive(index)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              className="flex w-full cursor-default items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm focus-ring hover:bg-mint-faint"
            >
              <span aria-hidden className={cn("size-2.5 rounded-full", CHART_COLORS[index].dot)} />
              <span className="flex-1">{slice.label}</span>
              <span className="font-semibold tabular-nums">{format(slice.value)}</span>
              <span className="w-10 text-right text-ink-muted tabular-nums">
                {Math.round(slice.share * 100)}%
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

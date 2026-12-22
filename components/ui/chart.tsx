"use client";

import { type ComponentProps, type KeyboardEvent, useCallback, useState } from "react";

import { cn } from "@/lib/cn";

export type ChartSeries = { label: string; values: number[] };

export const CHART_COLORS = [
  { fill: "fill-chart-1", stroke: "stroke-chart-1", dot: "bg-chart-1" },
  { fill: "fill-chart-2", stroke: "stroke-chart-2", dot: "bg-chart-2" },
  { fill: "fill-chart-3", stroke: "stroke-chart-3", dot: "bg-chart-3" },
  { fill: "fill-chart-4", stroke: "stroke-chart-4", dot: "bg-chart-4" },
];

export const formatNumber = (value: number) => value.toLocaleString("pt-BR");

export function niceMax(values: number[]) {
  const max = Math.max(...values, 0);
  if (max === 0) return 1;
  const unit = 10 ** Math.floor(Math.log10(max));

  return [1, 2, 4, 5, 8, 10].map((step) => step * unit).find((step) => step >= max)!;
}

export function useWidth() {
  const [width, setWidth] = useState(0);
  const ref = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, width] as const;
}

export function useActiveIndex(count: number) {
  const [active, setActive] = useState<number | null>(null);

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setActive((index) => (index === null ? 0 : (index + step + count) % count));
  }

  return { active, setActive, onKeyDown };
}

type ChartCardProps = ComponentProps<"section"> & { title: string; description?: string };

export function ChartCard({ title, description, className, children, ...props }: ChartCardProps) {
  return (
    <section
      data-slot="chart-card"
      className={cn("min-w-0 rounded-2xl border border-line-soft bg-white p-5", className)}
      {...props}
    >
      <h3 className="text-lg">{title}</h3>
      {description && <p className="text-sm text-ink-muted">{description}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function ChartLegend({ labels }: { labels: string[] }) {
  return (
    <ul data-slot="chart-legend" className="mb-3 flex flex-wrap gap-x-4 gap-y-1">
      {labels.map((label, index) => (
        <li key={label} className="flex items-center gap-2 text-sm text-ink-secondary">
          <span aria-hidden className={cn("size-2.5 rounded-full", CHART_COLORS[index].dot)} />
          {label}
        </li>
      ))}
    </ul>
  );
}

type ChartTooltipProps = {
  x: number;
  width: number;
  gap: number;
  title: string;
  rows: { label: string; value: string; index: number }[];
};

export function ChartTooltip({ x, width, gap, title, rows }: ChartTooltipProps) {
  return (
    <div
      data-slot="chart-tooltip"
      role="status"
      className="pointer-events-none absolute top-0 z-10 min-w-32 rounded-xl bg-white px-3 py-2 text-sm whitespace-nowrap shadow-popover ring-1 ring-line-soft"
      style={x > width / 2 ? { right: width - x + gap } : { left: x + gap }}
    >
      <p className="font-semibold">{title}</p>
      {rows.map((row) => (
        <p key={row.label} className="flex items-center gap-2 text-ink-secondary">
          <span aria-hidden className={cn("size-2 rounded-full", CHART_COLORS[row.index].dot)} />
          {row.label}
          <span className="ml-auto pl-3 font-semibold text-ink tabular-nums">{row.value}</span>
        </p>
      ))}
    </div>
  );
}

export function ChartTable({
  categories,
  series,
}: {
  categories: string[];
  series: ChartSeries[];
}) {
  return (
    <table className="sr-only">
      <thead>
        <tr>
          <th>Item</th>
          {series.map((item) => (
            <th key={item.label}>{item.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {categories.map((category, index) => (
          <tr key={category}>
            <th>{category}</th>
            {series.map((item) => (
              <td key={item.label}>{formatNumber(item.values[index])}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

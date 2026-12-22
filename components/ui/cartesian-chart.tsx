"use client";

import { cn } from "@/lib/cn";

import {
  CHART_COLORS,
  ChartLegend,
  type ChartSeries,
  ChartTable,
  ChartTooltip,
  formatNumber,
  niceMax,
  useActiveIndex,
  useWidth,
} from "./chart";

type CartesianProps = {
  categories: string[];
  series: ChartSeries[];
  label: string;
  format?: (value: number) => string;
  height?: number;
  className?: string;
};

const LEFT = 44;
const TOP = 10;
const BOTTOM = 26;
const BAR_GAP = 2;

function barPath(x: number, y: number, width: number, height: number) {
  const radius = Math.min(4, width / 2, height);

  return `M${x} ${y + height}V${y + radius}Q${x} ${y} ${x + radius} ${y}H${x + width - radius}Q${x + width} ${y} ${x + width} ${y + radius}V${y + height}Z`;
}

function Cartesian({
  type,
  categories,
  series,
  label,
  format = formatNumber,
  height = 240,
  className,
}: CartesianProps & { type: "bar" | "line" | "area" }) {
  const [ref, width] = useWidth();
  const { active, setActive, onKeyDown } = useActiveIndex(categories.length);
  const max = niceMax(series.flatMap((item) => item.values));
  const plotHeight = height - TOP - BOTTOM;
  const band = Math.max(0, width - LEFT) / categories.length;
  const center = (index: number) => LEFT + band * (index + 0.5);
  const y = (value: number) => TOP + plotHeight * (1 - value / max);
  const barWidth = Math.max(
    2,
    Math.min(24, (band * 0.7 - BAR_GAP * (series.length - 1)) / series.length),
  );
  const groupWidth = barWidth * series.length + BAR_GAP * (series.length - 1);
  const labelStep = Math.max(1, Math.ceil(48 / Math.max(band, 1)));

  return (
    <div data-slot={`${type}-chart`} className={cn("w-full min-w-0", className)}>
      {series.length > 1 && <ChartLegend labels={series.map((item) => item.label)} />}
      <div ref={ref} className="relative" style={{ height }}>
        {width > 0 && (
          <svg
            width={width}
            height={height}
            role="img"
            aria-label={label}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onBlur={() => setActive(null)}
            onPointerLeave={() => setActive(null)}
            className="block overflow-visible rounded-md focus-ring"
          >
            {[0, 0.5, 1].map((ratio) => (
              <g key={ratio}>
                <line
                  x1={LEFT}
                  x2={width}
                  y1={y(max * ratio)}
                  y2={y(max * ratio)}
                  className={ratio === 0 ? "stroke-line" : "stroke-line-soft"}
                />
                <text
                  x={LEFT - 8}
                  y={y(max * ratio) + 4}
                  textAnchor="end"
                  className="fill-ink-muted text-xs tabular-nums"
                >
                  {format(max * ratio)}
                </text>
              </g>
            ))}
            {active !== null && (
              <rect
                x={LEFT + band * active}
                y={TOP}
                width={band}
                height={plotHeight}
                className="fill-mint-faint"
              />
            )}
            {series.map((item, seriesIndex) => {
              const color = CHART_COLORS[seriesIndex];
              if (type === "bar") {
                return item.values.map((value, index) => (
                  <path
                    key={categories[index]}
                    d={barPath(
                      center(index) - groupWidth / 2 + seriesIndex * (barWidth + BAR_GAP),
                      y(value),
                      barWidth,
                      Math.max(0, y(0) - y(value)),
                    )}
                    className={color.fill}
                  />
                ));
              }
              const points = item.values.map((value, index) => `${center(index)},${y(value)}`);

              return (
                <g key={item.label}>
                  {type === "area" && (
                    <path
                      d={`M${center(0)},${y(0)}L${points.join("L")}L${center(points.length - 1)},${y(0)}Z`}
                      className={cn(color.fill, "opacity-10")}
                    />
                  )}
                  <polyline
                    points={points.join(" ")}
                    strokeWidth={2}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    className={cn("fill-none", color.stroke)}
                  />
                  {active !== null && (
                    <circle
                      cx={center(active)}
                      cy={y(item.values[active])}
                      r={5}
                      strokeWidth={2}
                      className={cn("stroke-white", color.fill)}
                    />
                  )}
                </g>
              );
            })}
            {categories.map((category, index) => (
              <g key={category}>
                {index % labelStep === 0 && (
                  <text
                    x={center(index)}
                    y={height - 6}
                    textAnchor="middle"
                    className="fill-ink-muted text-xs"
                  >
                    {category}
                  </text>
                )}
                <rect
                  x={LEFT + band * index}
                  y={0}
                  width={band}
                  height={height}
                  className="fill-transparent"
                  onPointerEnter={() => setActive(index)}
                />
              </g>
            ))}
          </svg>
        )}
        {active !== null && (
          <ChartTooltip
            x={center(active)}
            width={width}
            gap={band / 2 + 4}
            title={categories[active]}
            rows={series.map((item, index) => ({
              label: item.label,
              value: format(item.values[active]),
              index,
            }))}
          />
        )}
      </div>
      <ChartTable categories={categories} series={series} />
    </div>
  );
}

export function BarChart(props: CartesianProps) {
  return <Cartesian type="bar" {...props} />;
}

export function LineChart({ area = false, ...props }: CartesianProps & { area?: boolean }) {
  return <Cartesian type={area ? "area" : "line"} {...props} />;
}

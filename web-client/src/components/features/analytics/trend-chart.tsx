import { TREND_START } from "./analytics-data";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** `Apr 15`-style label for day `i` after the trend start. UTC so SSR/CSR agree. */
export function trendDayLabel(i: number) {
  const d = new Date(Date.UTC(TREND_START.year, TREND_START.monthIndex, TREND_START.day + i));
  return `${MONTHS[d.getUTCMonth()]} ${String(d.getUTCDate()).padStart(2, "0")}`;
}

const W = 900;
const H = 240;
const X0 = 60;
const X1 = 850;
const Y_BASE = 220;
const Y_TOP = 20;
const Y_MAX = 60;
const GRID = [0, 15, 30, 45, 60];
const X_TICKS = [0, 6, 13, 20, 27, 29];

export interface TrendChartProps {
  created: number[];
  resolved: number[];
}

/**
 * Two-series daily line chart as inline SVG (no chart dependency).
 * Flat strokes, hairline dashed grid, one faint area under "created".
 */
export function TrendChart({ created, resolved }: TrendChartProps) {
  const n = Math.min(created.length, resolved.length);
  const x = (i: number) => X0 + (i * (X1 - X0)) / (n - 1);
  const y = (v: number) => Y_BASE - (Math.min(v, Y_MAX) / Y_MAX) * (Y_BASE - Y_TOP);
  const line = (vals: number[]) =>
    vals
      .slice(0, n)
      .map((v, i) => `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)},${y(v).toFixed(1)}`)
      .join(" ");

  const peak = created.slice(0, n).reduce((best, v, i) => (v > created[best] ? i : best), 0);
  const avg = (vals: number[]) => Math.round(vals.slice(0, n).reduce((a, b) => a + b, 0) / n);

  return (
    <figure className="m-0">
      <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-1 text-label-sm">
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="h-0.5 w-3 bg-primary" />
          Created (Avg {avg(created)}/d)
        </span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="h-0.5 w-3 bg-accent" />
          Resolved (Avg {avg(resolved)}/d)
        </span>
      </figcaption>

      <div className="relative mt-3 w-full">
        <svg
          role="img"
          aria-label={`Daily incidents created versus resolved over ${n} days. Peak on ${trendDayLabel(peak)}: ${created[peak]} created, ${resolved[peak]} resolved.`}
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full overflow-visible"
        >
          {GRID.map((g) => {
            const gy = y(g);
            return (
              <g key={g}>
                <line
                  x1={40}
                  x2={880}
                  y1={gy}
                  y2={gy}
                  stroke="var(--color-border)"
                  strokeDasharray={g === 0 ? undefined : "2,2"}
                />
                <text
                  x={32}
                  y={gy + 4}
                  textAnchor="end"
                  className="mono-data fill-muted-foreground text-[10px]"
                >
                  {g}
                </text>
              </g>
            );
          })}

          <path
            d={`${line(created)} L ${x(n - 1)},${Y_BASE} L ${x(0)},${Y_BASE} Z`}
            fill="var(--color-primary)"
            fillOpacity={0.04}
          />
          <path
            d={line(created)}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={line(resolved)}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx={x(peak)} cy={y(created[peak])} r={3.5} fill="var(--color-primary)" stroke="#fff" strokeWidth={1.5} />
          <circle cx={x(peak)} cy={y(resolved[peak])} r={3.5} fill="var(--color-accent)" stroke="#fff" strokeWidth={1.5} />

          {X_TICKS.filter((t) => t < n).map((t) => (
            <text
              key={t}
              x={x(t)}
              y={235}
              textAnchor="middle"
              className="mono-data fill-muted-foreground text-[10px]"
            >
              {trendDayLabel(t)}
            </text>
          ))}
        </svg>

        <span
          style={{ left: `${(x(peak) / W) * 100}%` }}
          className="mono-data pointer-events-none absolute top-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-0.5 text-label-sm text-primary-foreground"
        >
          {trendDayLabel(peak)} Surge: {created[peak]} Inflow / {resolved[peak]} Resolved
        </span>
      </div>
    </figure>
  );
}

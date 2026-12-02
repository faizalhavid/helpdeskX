import { cn } from "@/lib/utils";

export interface SparklineProps {
  values: number[];
  /** Accessible description of the trend. */
  label: string;
  tone?: "accent" | "critical" | "slate";
  height?: number;
  className?: string;
}

const stroke = {
  accent: "var(--color-accent)",
  critical: "var(--color-destructive)",
  slate: "var(--color-status-new-fg)",
} as const;

/** Minimal flat line chart (no gradient fill). */
export function Sparkline({ values, label, tone = "accent", height = 40, className }: SparklineProps) {
  if (values.length < 2) return null;
  const w = 100;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = height - 4 - ((v - min) / span) * (height - 8);
    return [x, y] as const;
  });
  const last = pts[pts.length - 1];
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${w} ${height}`}
      preserveAspectRatio="none"
      className={cn("h-10 w-full overflow-visible", className)}
    >
      <polyline
        fill="none"
        stroke={stroke[tone]}
        strokeWidth={1.75}
        vectorEffect="non-scaling-stroke"
        points={pts.map((p) => p.join(",")).join(" ")}
      />
      <circle cx={last[0]} cy={last[1]} r={2} fill={stroke[tone]} />
    </svg>
  );
}

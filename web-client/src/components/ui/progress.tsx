import { cn } from "@/lib/utils";

export type ProgressTone = "primary" | "accent" | "warning" | "critical" | "muted" | "slate";

const toneClass: Record<ProgressTone, string> = {
  primary: "bg-primary",
  accent: "bg-accent",
  warning: "bg-warning",
  critical: "bg-destructive",
  muted: "bg-muted-foreground/50",
  slate: "bg-status-new-fg",
};

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  tone?: ProgressTone;
  size?: "sm" | "md";
  /** Accessible name. */
  label: string;
}

/** Flat rectangular progress bar. */
export function ProgressBar({
  value,
  max = 100,
  tone = "accent",
  size = "md",
  label,
  className,
  ...props
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("w-full overflow-hidden rounded-sm bg-muted", size === "sm" ? "h-1" : "h-2", className)}
      {...props}
    >
      <div className={cn("h-full", toneClass[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}

export interface BarSegment {
  id: string;
  label: string;
  value: number;
  tone: ProgressTone;
}

export interface SegmentedBarProps {
  segments: BarSegment[];
  /** Accessible summary, e.g. "Role distribution". */
  label: string;
  className?: string;
}

/** Stacked distribution bar with a value legend (role distribution, etc.). */
export function SegmentedBar({ segments, label, className }: SegmentedBarProps) {
  const total = segments.reduce((n, s) => n + s.value, 0) || 1;
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div role="img" aria-label={label} className="flex h-2 w-full gap-px overflow-hidden rounded-sm bg-muted">
        {segments.map((s) => (
          <div key={s.id} className={toneClass[s.tone]} style={{ width: `${(s.value / total) * 100}%` }} />
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
        {segments.map((s) => (
          <li key={s.id} className="flex items-center gap-2 text-body-sm">
            <span aria-hidden className={cn("size-2 rounded-sm", toneClass[s.tone])} />
            <span className="text-muted-foreground">{s.label}:</span>
            <span className="mono-data font-medium">{s.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

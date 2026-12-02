import { cn } from "@/lib/utils";

export interface KeyValueRow {
  label: React.ReactNode;
  value: React.ReactNode;
  tone?: "default" | "accent" | "critical" | "warning";
}

export interface KeyValueListProps {
  rows: KeyValueRow[];
  /** Render values in the mono/tabular face (default). */
  mono?: boolean;
  /** Inset tinted background, as used inside metric tiles. */
  inset?: boolean;
  className?: string;
}

const tones = {
  default: "text-foreground",
  accent: "text-accent",
  critical: "text-destructive",
  warning: "text-status-pending-fg",
} as const;

/** Label → value rows for compact telemetry (`<dl>`). */
export function KeyValueList({ rows, mono = true, inset, className }: KeyValueListProps) {
  return (
    <dl className={cn("flex flex-col gap-1 text-body-sm", inset && "rounded-md bg-muted/60 p-2.5", className)}>
      {rows.map((r, i) => (
        <div key={i} className="flex items-baseline justify-between gap-3">
          <dt className="text-muted-foreground">{r.label}</dt>
          <dd className={cn("text-right font-medium", mono && "mono-data", tones[r.tone ?? "default"])}>
            {r.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

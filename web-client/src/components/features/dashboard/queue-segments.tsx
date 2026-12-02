import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Card, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export interface QueueSegment {
  id: string;
  label: string;
  count: number;
  /** Dot + chip color. */
  tone?: "neutral" | "amber" | "accent" | "critical";
}

export interface QueueSegmentsProps {
  segments: QueueSegment[];
  footer?: { text: string; actionLabel: string; onAction?: () => void };
  onSelect?: (segment: QueueSegment) => void;
}

const dot = {
  neutral: "bg-muted-foreground/60",
  amber: "bg-warning",
  accent: "bg-accent",
  critical: "bg-destructive",
} as const;
const chip = {
  neutral: "bg-muted text-muted-foreground",
  amber: "bg-status-pending-bg text-status-pending-fg",
  accent: "bg-accent-soft text-accent",
  critical: "bg-priority-critical-bg text-destructive",
} as const;

/** Triage queue segments (unassigned pool, awaiting L2, stale…). */
export function QueueSegments({ segments, footer, onSelect }: QueueSegmentsProps) {
  return (
    <Card flush>
      <CardHeader title="Triage queues & segments" />
      <ul>
        {segments.map((s) => {
          const tone = s.tone ?? "neutral";
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onSelect?.(s)}
                className="flex w-full items-center gap-2 px-4 py-2 text-left text-body-md transition-colors hover:bg-row-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/30"
              >
                <span aria-hidden className={cn("size-2 rounded-full", dot[tone])} />
                <span className="flex-1">{s.label}</span>
                <span className={cn("mono-data rounded-md px-1.5 text-label-sm", chip[tone])}>
                  {s.count}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {footer && (
        <div className="flex items-center justify-between border-t border-border px-4 py-2 text-body-sm">
          <span className="mono-data text-muted-foreground">{footer.text}</span>
          <button
            type="button"
            onClick={footer.onAction}
            className="flex items-center gap-1 font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
          >
            {footer.actionLabel}
            <Icon icon={ArrowRight01Icon} size={12} />
          </button>
        </div>
      )}
    </Card>
  );
}

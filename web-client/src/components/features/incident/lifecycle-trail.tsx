import { cn } from "@/lib/utils";

export interface LifecycleTrailProps {
  /** Ordered states, e.g. `["NEW","TRIAGE","IN_PROGRESS","RESOLVED"]`. */
  states: string[];
  /** The current state; earlier ones render struck-through as completed. */
  current: string;
  className?: string;
}

/** Status transition trail used under the lifecycle toast. */
export function LifecycleTrail({ states, current, className }: LifecycleTrailProps) {
  const idx = states.indexOf(current);
  return (
    <ol aria-label="Lifecycle" className={cn("mono-data flex flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-border bg-card px-3 py-2", className)}>
      {states.map((s, i) => (
        <li key={s} aria-current={i === idx ? "step" : undefined} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="text-muted-foreground">›</span>}
          <span
            className={cn(
              i < idx && "text-muted-foreground line-through",
              i === idx && "rounded-md bg-status-in-progress-bg px-1.5 font-medium text-status-in-progress-fg",
              i > idx && "text-muted-foreground",
            )}
          >
            {s}
          </span>
        </li>
      ))}
    </ol>
  );
}

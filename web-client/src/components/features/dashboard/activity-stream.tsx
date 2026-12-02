import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export interface ActivityItem {
  id: string;
  /** Relative time, e.g. `12m`. */
  age: string;
  ticketNumber: string;
  actor: string;
  message: string;
}

export interface ActivityStreamProps {
  items: ActivityItem[];
  status?: "default" | "loading" | "empty" | "error";
  live?: boolean;
  onRetry?: () => void;
}

/** Recent activity feed widget. */
export function ActivityStream({
  items,
  status = "default",
  live,
  onRetry,
}: ActivityStreamProps) {
  return (
    <Card flush>
      <CardHeader
        title="Incident activity stream"
        meta={
          live ? (
            <span className="flex items-center gap-1.5 text-accent">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              Live
            </span>
          ) : undefined
        }
      />
      {status === "loading" && (
        <ul className="flex flex-col gap-3 p-4" aria-busy>
          {[0, 1, 2, 3].map((i) => (
            <li key={i}>
              <Skeleton className="h-10 w-full" />
            </li>
          ))}
        </ul>
      )}
      {status === "empty" && (
        <p className="p-6 text-center text-body-md text-muted-foreground">
          No recent activity.
        </p>
      )}
      {status === "error" && (
        <div role="alert" className="flex flex-col items-center gap-2 p-6 text-center">
          <p className="text-body-md text-destructive">Activity feed unavailable.</p>
          {onRetry && (
            <Button size="compact" variant="secondary" onClick={onRetry}>
              Retry
            </Button>
          )}
        </div>
      )}
      {status === "default" && (
        <ul className="divide-y divide-border">
          {items.map((i) => (
            <li key={i.id} className="flex gap-3 px-4 py-2.5">
              <span className="mono-data w-8 shrink-0 text-muted-foreground">{i.age}</span>
              <div className="min-w-0">
                <p className="text-body-md">
                  <span className="mono-data font-medium">{i.ticketNumber}</span>
                  <span className="text-muted-foreground"> · </span>
                  {i.actor}
                </p>
                <p className="text-body-sm text-muted-foreground">{i.message}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

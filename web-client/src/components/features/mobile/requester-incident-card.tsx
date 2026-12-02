import { Alert02Icon, Archive01Icon, Clock01Icon, UserIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { ProgressBar } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { StatePanel } from "@/components/ui/state-panel";
import { Button } from "@/components/ui/button";
import type { ViewStatus } from "@/components/ui/view-status";
import { IncidentPriorityBadge, IncidentStatusBadge } from "@/components/features/incident/incident-status-badge";
import type { IncidentPriorityValue, IncidentStatusValue } from "@/components/features/incident/types";
import { cn } from "@/lib/utils";

export interface RequesterIncident {
  id: string;
  ticketNumber: string;
  title: string;
  priority: IncidentPriorityValue;
  status: IncidentStatusValue;
  /** Agent or queue handling it. */
  handler?: string;
  handlerKind?: "agent" | "queue";
  /** “42m ago” / “Yesterday”. */
  updated: string;
  /** 0–100; shown for in-progress work. */
  progress?: number;
  /** The agent is waiting on the requester. */
  needsAction?: boolean;
}

export interface RequesterIncidentCardProps {
  incident: RequesterIncident;
  onSelect?: (incident: RequesterIncident) => void;
  onReply?: (incident: RequesterIncident) => void;
}

/** Mobile card for the requester's own incidents. ≥44px tap target. */
export function RequesterIncidentCard({ incident, onSelect, onReply }: RequesterIncidentCardProps) {
  const resolved = incident.status === "RESOLVED" || incident.status === "CLOSED";
  return (
    <article className={cn("overflow-hidden rounded-lg border border-border bg-card", resolved && "opacity-80")}>
      {incident.needsAction && (
        <div className="flex items-center justify-between gap-2 border-b border-notice-danger-border bg-notice-danger-bg px-3 py-2 text-notice-danger-fg">
          <span className="flex items-center gap-1.5 text-label-md font-medium uppercase">
            <Icon icon={Alert02Icon} size={14} /> Action needed
          </span>
          <button
            type="button"
            onClick={() => onReply?.(incident)}
            className="min-h-6 text-body-sm font-medium underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
          >
            Reply required
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => onSelect?.(incident)}
        className="flex w-full min-h-11 flex-col gap-2 p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/30"
      >
        <span className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <span className="mono-data rounded-md bg-muted px-1.5 py-0.5 font-medium">#{incident.ticketNumber}</span>
            <IncidentPriorityBadge priority={incident.priority} />
          </span>
          <IncidentStatusBadge status={incident.status} />
        </span>
        <span className="text-body-lg font-medium">{incident.title}</span>
        {incident.progress !== undefined && !resolved && (
          <ProgressBar label="Resolution progress" value={incident.progress} />
        )}
        <span className="flex items-center justify-between gap-2 text-body-sm text-muted-foreground">
          <span className="flex min-w-0 items-center gap-1.5">
            <Icon icon={incident.handlerKind === "queue" ? Archive01Icon : UserIcon} size={14} />
            <span className="truncate">{incident.handler ?? "Awaiting assignment"}</span>
          </span>
          <span className="mono-data flex shrink-0 items-center gap-1">
            <Icon icon={Clock01Icon} size={12} />
            {incident.updated}
          </span>
        </span>
      </button>
    </article>
  );
}

export interface RequesterIncidentListProps {
  incidents: RequesterIncident[];
  status?: ViewStatus;
  /** `no-results` for a search/filter with no matches. */
  emptyKind?: "empty" | "no-results";
  onSelect?: (incident: RequesterIncident) => void;
  onReply?: (incident: RequesterIncident) => void;
  onRetry?: () => void;
  onReport?: () => void;
}

export function RequesterIncidentList({
  incidents,
  status = "default",
  emptyKind = "empty",
  onSelect,
  onReply,
  onRetry,
  onReport,
}: RequesterIncidentListProps) {
  if (status === "loading") {
    return (
      <div className="flex flex-col gap-3" aria-busy role="status" aria-label="Loading incidents">
        {[0, 1, 2].map((i) => <Skeleton key={i} className="h-28 w-full" />)}
      </div>
    );
  }
  if (status === "error") {
    return (
      <StatePanel
        kind="error"
        title="Couldn’t load your incidents"
        actions={onRetry && <Button variant="secondary" size="base" onClick={onRetry}>Retry</Button>}
      />
    );
  }
  if (status === "empty" || incidents.length === 0) {
    return (
      <StatePanel
        kind={emptyKind}
        title={emptyKind === "empty" ? "You have no open incidents" : "No incidents match your search"}
        description={emptyKind === "empty" ? "Report an issue and an agent will pick it up shortly." : "Try a different keyword or clear the filter."}
        actions={emptyKind === "empty" && onReport ? <Button size="base" onClick={onReport}>Report an issue</Button> : undefined}
      />
    );
  }
  return (
    <ul className="flex flex-col gap-3">
      {incidents.map((i) => (
        <li key={i.id}>
          <RequesterIncidentCard incident={i} onSelect={onSelect} onReply={onReply} />
        </li>
      ))}
    </ul>
  );
}

import { Clock01Icon, FlashIcon, HelpCircleIcon } from "@hugeicons/core-free-icons";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { StatePanel } from "@/components/ui/state-panel";
import type { ViewStatus } from "@/components/ui/view-status";
import { IncidentPriorityBadge, IncidentStatusBadge } from "@/components/features/incident/incident-status-badge";
import type { IncidentPriorityValue, IncidentStatusValue } from "@/components/features/incident/types";
import { cn } from "@/lib/utils";

export interface AgentQueueIncident {
  id: string;
  ticketNumber: string;
  title: string;
  summary?: string;
  priority: IncidentPriorityValue;
  status: IncidentStatusValue;
  /** Remaining SLA, e.g. `1h 40m`. */
  slaLabel?: string;
  /** SLA nearly breached: highlights in red. */
  slaUrgent?: boolean;
  assignee?: string;
  /** Footer chip for non-assignee context (vendor ticket, team). */
  contextLabel?: string;
}

export interface AgentQueueCardProps {
  incident: AgentQueueIncident;
  onSelect?: (incident: AgentQueueIncident) => void;
  onClaim?: (incident: AgentQueueIncident) => void;
}

/** Mobile queue row. Unassigned critical items get a red edge and a Claim button. */
export function AgentQueueCard({ incident, onSelect, onClaim }: AgentQueueCardProps) {
  const unassigned = !incident.assignee;
  const critical = incident.priority === "CRITICAL";
  return (
    <article
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-card",
        critical && unassigned && "shadow-[inset_4px_0_0_var(--color-destructive)]",
      )}
    >
      <button
        type="button"
        onClick={() => onSelect?.(incident)}
        className="flex w-full flex-col gap-1.5 p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/30"
      >
        <span className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <IncidentPriorityBadge priority={incident.priority} display="both" />
            <span className="mono-data text-muted-foreground">#{incident.ticketNumber}</span>
          </span>
          {incident.slaLabel && (
            <span
              className={cn(
                "mono-data flex items-center gap-1 rounded-md px-1.5 py-0.5 text-body-sm",
                incident.slaUrgent ? "bg-notice-danger-bg font-medium text-notice-danger-fg" : "text-muted-foreground",
              )}
            >
              <Icon icon={Clock01Icon} size={12} />
              SLA {incident.slaLabel}
            </span>
          )}
        </span>
        <span className="text-body-lg font-medium">{incident.title}</span>
        {incident.summary && <span className="line-clamp-2 text-body-md text-muted-foreground">{incident.summary}</span>}
      </button>
      <div className={cn("flex items-center justify-between gap-2 px-3 py-2", unassigned && "bg-muted/60")}>
        {incident.assignee ? (
          <span className="flex min-w-0 items-center gap-2 text-body-md">
            <Avatar name={incident.assignee} size="sm" />
            <span className="truncate">{incident.assignee}</span>
          </span>
        ) : (
          <span className="flex items-center gap-2 text-body-md text-muted-foreground">
            <span className="flex size-6 items-center justify-center rounded-md bg-muted"><Icon icon={HelpCircleIcon} size={14} /></span>
            Unassigned
          </span>
        )}
        {unassigned ? (
          <Button size="base" variant="accent" className="min-h-11" onClick={() => onClaim?.(incident)}>
            Claim L1
          </Button>
        ) : incident.contextLabel ? (
          <Badge mono className="normal-case">{incident.contextLabel}</Badge>
        ) : (
          <IncidentStatusBadge status={incident.status} />
        )}
      </div>
    </article>
  );
}

export interface QueueSummary {
  active: number;
  assigned: number;
  critical: number;
}

export function QueueSummaryTiles({ summary }: { summary: QueueSummary }) {
  const tiles = [
    { label: "Active", value: summary.active, cls: "bg-card" },
    { label: "Assigned", value: summary.assigned, cls: "bg-accent-soft text-accent" },
    { label: "P1/P2 crit", value: summary.critical, cls: "bg-notice-danger-bg text-notice-danger-fg" },
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {tiles.map((t) => (
        <div key={t.label} className={cn("rounded-lg border border-border p-3", t.cls)}>
          <p className="text-label-sm uppercase opacity-80">{t.label}</p>
          <p className="mono-data text-headline-xl">{t.value}</p>
        </div>
      ))}
    </div>
  );
}

export interface AgentQueueListProps {
  incidents: AgentQueueIncident[];
  status?: ViewStatus;
  emptyKind?: "empty" | "no-results";
  onSelect?: (incident: AgentQueueIncident) => void;
  onClaim?: (incident: AgentQueueIncident) => void;
  onRetry?: () => void;
  onRefresh?: () => void;
}

export function AgentQueueList({
  incidents,
  status = "default",
  emptyKind = "empty",
  onSelect,
  onClaim,
  onRetry,
  onRefresh,
}: AgentQueueListProps) {
  if (status === "loading") {
    return <div className="flex flex-col gap-3" aria-busy>{[0, 1, 2].map((i) => <Skeleton key={i} className="h-28 w-full" />)}</div>;
  }
  if (status === "error") {
    return <StatePanel kind="error" actions={onRetry && <Button variant="secondary" size="base" onClick={onRetry}>Retry dispatch</Button>} />;
  }
  if (status === "empty" || incidents.length === 0) {
    return (
      <StatePanel
        kind={emptyKind}
        actions={emptyKind === "empty" && onRefresh ? <Button size="base" onClick={onRefresh}>Refresh queue</Button> : undefined}
      />
    );
  }
  return (
    <ul className="flex flex-col gap-3">
      {incidents.map((i) => (
        <li key={i.id}>
          <AgentQueueCard incident={i} onSelect={onSelect} onClaim={onClaim} />
        </li>
      ))}
    </ul>
  );
}

/** Floating “claim next” pill. Pin inside a relatively-positioned frame. */
export function ClaimNextButton({ count, onClick }: { count: number; onClick?: () => void }) {
  return (
    <Button
      variant="primary"
      size="base"
      className="min-h-12 shadow-overlay"
      leadingIcon={FlashIcon}
      onClick={onClick}
      disabled={count === 0}
    >
      Claim next P1
      <span className="mono-data ml-1 rounded-md bg-destructive px-1.5 text-label-sm">{count}</span>
    </Button>
  );
}

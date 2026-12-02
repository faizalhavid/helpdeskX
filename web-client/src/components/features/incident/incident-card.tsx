import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { IncidentPriorityBadge, IncidentStatusBadge } from "./incident-status-badge";
import type { IncidentRowData } from "./types";

export interface IncidentCardProps {
  incident: IncidentRowData;
  onSelect?: (incident: IncidentRowData) => void;
  selected?: boolean;
  className?: string;
}

/** Compact list item for the mobile queue / side lists. */
export function IncidentCard({ incident, onSelect, selected, className }: IncidentCardProps) {
  const critical = incident.priority === "CRITICAL";
  const body = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="mono-data font-medium">{incident.ticketNumber}</span>
        <div className="flex items-center gap-1.5">
          <IncidentPriorityBadge priority={incident.priority} />
          <IncidentStatusBadge status={incident.status} />
        </div>
      </div>
      <p className="line-clamp-2 text-body-md font-medium">{incident.title}</p>
      <div className="flex items-center justify-between gap-2 text-body-sm text-muted-foreground">
        <span className="flex min-w-0 items-center gap-1.5">
          <Badge mono>{incident.category}</Badge>
          <span className="truncate">{incident.requester.name}</span>
        </span>
        <span className="flex items-center gap-1.5">
          {incident.age && <span className="mono-data">{incident.age}</span>}
          {incident.assignee && <Avatar name={incident.assignee.name} size="sm" />}
        </span>
      </div>
    </>
  );

  const classes = cn(
    "flex flex-col gap-2 text-left",
    critical && "shadow-[inset_3px_0_0_var(--color-destructive)]",
    selected && "border-ring bg-accent-soft",
    className,
  );

  if (!onSelect) return <Card className={classes}>{body}</Card>;
  return (
    <Card
      className={cn(
        classes,
        "cursor-pointer transition-colors hover:bg-row-hover focus-within:ring-2 focus-within:ring-ring/30",
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(incident)}
        aria-pressed={selected}
        className="flex flex-col gap-2 text-left focus-visible:outline-none"
      >
        {body}
      </button>
    </Card>
  );
}

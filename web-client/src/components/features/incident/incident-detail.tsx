import {
  ArrowUp01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
} from "@hugeicons/core-free-icons";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { IncidentPriorityBadge, IncidentStatusBadge } from "./incident-status-badge";
import type { IncidentPriorityValue, IncidentStatusValue } from "./types";

export interface IncidentDetailData {
  ticketNumber: string;
  title: string;
  status: IncidentStatusValue;
  priority: IncidentPriorityValue;
  category: string;
  loggedAt: string;
  /** e.g. `SLA Breach: 00:27:14`. */
  slaText?: string;
  assignee?: { name: string; role: string; group?: string };
  requester?: { name: string; role: string; email?: string; location?: string };
}

export interface IncidentDetailHeaderProps {
  incident?: IncidentDetailData;
  loading?: boolean;
  onEscalate?: () => void;
  onResolve?: () => void;
  onReassign?: () => void;
}

/** Ticket title block with key, badges, SLA and primary workflow actions. */
export function IncidentDetailHeader({
  incident,
  loading,
  onEscalate,
  onResolve,
}: IncidentDetailHeaderProps) {
  if (loading || !incident) {
    return (
      <Card className="flex flex-col gap-3" aria-busy>
        <Skeleton className="h-4 w-64" />
        <Skeleton className="h-7 w-2/3" />
        <Skeleton className="h-4 w-40" />
      </Card>
    );
  }
  return (
    <Card className="flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mono-data text-muted-foreground">
            INCIDENTS / {incident.ticketNumber}
          </span>
          <IncidentPriorityBadge priority={incident.priority} display="both" />
          <IncidentStatusBadge status={incident.status} />
          {incident.slaText && (
            <span className="mono-data text-destructive">{incident.slaText}</span>
          )}
        </div>
        <h1 className="text-headline-xl">{incident.title}</h1>
        <p className="flex items-center gap-3 text-body-md text-muted-foreground">
          <Badge mono className="normal-case">
            {incident.category}
          </Badge>
          <span className="flex items-center gap-1">
            <Icon icon={Clock01Icon} size={14} />
            Logged {incident.loggedAt}
          </span>
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="secondary" leadingIcon={ArrowUp01Icon} onClick={onEscalate}>
          Escalate (L2)
        </Button>
        <Button variant="accent" leadingIcon={CheckmarkCircle02Icon} onClick={onResolve}>
          Resolve incident
        </Button>
      </div>
    </Card>
  );
}

export interface IncidentPeoplePanelProps {
  incident: IncidentDetailData;
  onReassign?: () => void;
}

/** Ownership + requester context side panels. */
export function IncidentPeoplePanel({ incident, onReassign }: IncidentPeoplePanelProps) {
  return (
    <div className="flex flex-col gap-3">
      <Card flush>
        <CardHeader title="Incident ownership" />
        <CardBody className="flex flex-col gap-3">
          {incident.assignee ? (
            <div className="flex items-center gap-3">
              <Avatar name={incident.assignee.name} size="lg" presence="online" />
              <div className="leading-tight">
                <p className="text-body-md font-medium">{incident.assignee.name}</p>
                <p className="text-body-sm text-muted-foreground">{incident.assignee.role}</p>
              </div>
            </div>
          ) : (
            <p className="text-body-md text-muted-foreground">Unassigned</p>
          )}
          {incident.assignee?.group && (
            <dl className="flex justify-between text-body-sm">
              <dt className="text-muted-foreground">Assignment group</dt>
              <dd>{incident.assignee.group}</dd>
            </dl>
          )}
          <Button variant="secondary" onClick={onReassign}>
            Reassign agent…
          </Button>
        </CardBody>
      </Card>

      {incident.requester && (
        <Card flush>
          <CardHeader title="Requester context" />
          <CardBody className="flex flex-col gap-1">
            <p className="text-body-md font-medium">{incident.requester.name}</p>
            <p className="text-body-sm text-muted-foreground">{incident.requester.role}</p>
            {incident.requester.email && (
              <p className="mono-data mt-1">{incident.requester.email}</p>
            )}
            {incident.requester.location && (
              <p className="mono-data text-muted-foreground">
                {incident.requester.location}
              </p>
            )}
          </CardBody>
        </Card>
      )}
    </div>
  );
}

export type TimelineEventKind = "note" | "system";

export interface TimelineEvent {
  id: string;
  kind: TimelineEventKind;
  actor: string;
  /** Muted tag next to the actor, e.g. “Internal note”. */
  tag?: string;
  body: string;
  time: string;
}

export interface IncidentTimelineProps {
  events: TimelineEvent[];
  status?: "default" | "loading" | "empty" | "error";
  onRetry?: () => void;
  className?: string;
}

/** Triage audit & event stream: agent notes and system transitions. */
export function IncidentTimeline({
  events,
  status = "default",
  onRetry,
  className,
}: IncidentTimelineProps) {
  return (
    <Card flush className={className}>
      <CardHeader
        title="Triage audit & event stream"
        meta={status === "default" ? `${events.length} events recorded` : undefined}
      />
      {status === "loading" && (
        <ul className="flex flex-col gap-3 p-4" aria-busy>
          {[0, 1, 2].map((i) => (
            <li key={i}>
              <Skeleton className="h-12 w-full" />
            </li>
          ))}
        </ul>
      )}
      {status === "empty" && (
        <p className="p-6 text-center text-body-md text-muted-foreground">
          No activity recorded yet.
        </p>
      )}
      {status === "error" && (
        <div role="alert" className="flex flex-col items-center gap-2 p-6 text-center">
          <p className="text-body-md text-destructive">Couldn’t load the activity stream.</p>
          {onRetry && (
            <Button size="compact" variant="secondary" onClick={onRetry}>
              Retry
            </Button>
          )}
        </div>
      )}
      {status === "default" && (
        <ol className="flex flex-col divide-y divide-border">
          {events.map((e) => (
            <li
              key={e.id}
              className={cn("flex gap-3 px-4 py-3", e.kind === "system" && "bg-muted/50")}
            >
              <Avatar name={e.actor} size="sm" tone={e.kind === "system" ? "soft" : "solid"} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-body-md">
                    <span className="font-medium">{e.actor}</span>
                    {e.tag && <span className="ml-2 text-body-sm text-muted-foreground">{e.tag}</span>}
                  </p>
                  <time className="mono-data shrink-0 text-muted-foreground">{e.time}</time>
                </div>
                <p className="text-body-md text-foreground/90">{e.body}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}

import { UserMultiple02Icon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CapabilityList, type Capability } from "./capability-list";
import { ROLE_META, type UserRole } from "./types";

export interface RoleCardData {
  role: UserRole;
  /** Short domain label, e.g. “System Governance”. */
  domain: string;
  /** Landing path shown for context only (display string — not a link). */
  landing: string;
  userCount: number;
  /** Share of total accounts, e.g. `1.4%`. */
  share: string;
  description: string;
  capabilities: Capability[];
  /** First few assignee names; `more` is the overflow count. */
  assignees: string[];
  more?: number;
}

export interface RoleCardProps {
  data: RoleCardData;
  onViewUsers?: (role: UserRole) => void;
  onConfigure?: (role: UserRole) => void;
}

/** Role summary card (Role Management grid). */
export function RoleCard({ data, onViewUsers, onConfigure }: RoleCardProps) {
  const meta = ROLE_META[data.role];
  return (
    <Card flush className="flex min-w-0 flex-col">
      <CardBody className="flex flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-headline-md">{meta.label}</h3>
              <Badge tone={meta.tone} mono>TIER {meta.tier}</Badge>
              <Badge>{data.domain}</Badge>
            </div>
            <p className="mono-data text-muted-foreground">Landing: {data.landing}</p>
          </div>
          <div className="shrink-0 sm:text-right">
            <Badge tone={data.role === "AGENT_L2" ? "accent" : "neutral"} mono>{data.userCount} Users</Badge>
            <p className="mono-data mt-1 text-body-sm text-muted-foreground">{data.share} of total</p>
          </div>
        </div>
        <p className="rounded-md bg-muted/60 p-2.5 text-body-md text-muted-foreground">{data.description}</p>
        <div>
          <p className="mb-1.5 text-label-sm uppercase text-muted-foreground">Operational capabilities</p>
          <CapabilityList items={data.capabilities} />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-body-sm text-muted-foreground">Active assignees:</span>
          {data.assignees.map((a) => (
            <Badge key={a} mono className="normal-case">{a}</Badge>
          ))}
          {data.more ? <Badge mono className="normal-case">+{data.more} more</Badge> : null}
        </div>
      </CardBody>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/40 px-4 py-2.5">
        <Button variant="ghost" size="compact" leadingIcon={UserMultiple02Icon} onClick={() => onViewUsers?.(data.role)}>
          View assigned users ({data.userCount})
        </Button>
        <Button variant="secondary" size="compact" onClick={() => onConfigure?.(data.role)}>
          Configure role scope
        </Button>
      </div>
    </Card>
  );
}

export interface RoleGridProps {
  roles: RoleCardData[];
  status?: "default" | "loading" | "empty" | "error";
  onViewUsers?: (role: UserRole) => void;
  onConfigure?: (role: UserRole) => void;
  onRetry?: () => void;
}

export function RoleGrid({ roles, status = "default", onViewUsers, onConfigure, onRetry }: RoleGridProps) {
  if (status === "loading") {
    return (
      <div className="grid gap-4 lg:grid-cols-2" aria-busy>
        {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-72" />)}
      </div>
    );
  }
  if (status === "error" || status === "empty") {
    return (
      <Card className="text-center">
        <p className="text-headline-sm">{status === "error" ? "Couldn’t load roles" : "No roles configured"}</p>
        {status === "error" && onRetry && (
          <Button className="mt-2" size="compact" variant="secondary" onClick={onRetry}>Retry</Button>
        )}
      </Card>
    );
  }
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {roles.map((r) => (
        <RoleCard key={r.role} data={r} onViewUsers={onViewUsers} onConfigure={onConfigure} />
      ))}
    </div>
  );
}

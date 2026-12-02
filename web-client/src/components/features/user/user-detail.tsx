import {
  Building03Icon,
  Clock01Icon,
  Edit02Icon,
  Location01Icon,
  ShutDownIcon,
  UserBlock01Icon,
  LockPasswordIcon,
} from "@hugeicons/core-free-icons";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkline } from "@/components/ui/sparkline";
import { StatePanel } from "@/components/ui/state-panel";
import { IncidentPriorityBadge, IncidentStatusBadge } from "@/components/features/incident/incident-status-badge";
import type { IncidentPriorityValue, IncidentStatusValue } from "@/components/features/incident/types";
import { CapabilityList, type Capability } from "./capability-list";
import { ROLE_META, STATE_TONE, type UserActiveState, type UserRole } from "./types";

export interface UserProfile {
  name: string;
  username: string;
  userId: string;
  role: UserRole;
  state: UserActiveState;
  department: string;
  location?: string;
  localTime?: string;
  fields: { label: string; value: React.ReactNode; mono?: boolean }[];
  ssoLabel?: string;
}

export interface AssignedIncident {
  id: string;
  ticketNumber: string;
  priority: IncidentPriorityValue;
  title: string;
  status: IncidentStatusValue;
  age: string;
}

export interface SlaMetric {
  label: string;
  value: string;
  footnote?: string;
  tone?: "default" | "accent";
}

export interface SecurityEvent {
  id: string;
  title: string;
  detail: string;
  time?: string;
}

export interface UserDetailViewProps {
  profile?: UserProfile;
  status?: "default" | "loading" | "error" | "not-found";
  capabilities: Capability[];
  workload: AssignedIncident[];
  slaMetrics: SlaMetric[];
  velocity?: number[];
  securityEvents: SecurityEvent[];
  onEdit?: () => void;
  onResetPassword?: () => void;
  onInvalidateSessions?: () => void;
  onDeactivate?: () => void;
  onRetry?: () => void;
}

/** User profile detail: identity, entitlements, workload, SLA, security audit. */
export function UserDetailView({
  profile,
  status = "default",
  capabilities,
  workload,
  slaMetrics,
  velocity,
  securityEvents,
  onEdit,
  onResetPassword,
  onInvalidateSessions,
  onDeactivate,
  onRetry,
}: UserDetailViewProps) {
  if (status === "loading" || (status === "default" && !profile)) {
    return (
      <div className="flex flex-col gap-4" aria-busy>
        <Skeleton className="h-16 w-full" />
        <div className="grid gap-4 lg:grid-cols-[1fr_22rem]">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }
  if (status === "error") {
    return (
      <StatePanel
        kind="error"
        title="Couldn’t load this user"
        actions={onRetry && <Button size="compact" variant="secondary" onClick={onRetry}>Retry</Button>}
      />
    );
  }
  if (status === "not-found" || !profile) {
    return <StatePanel kind="not-found" title="User not found" description="The account may have been removed or never existed." />;
  }

  const role = ROLE_META[profile.role];

  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar name={profile.name} size="lg" presence={profile.state === "ACTIVE" ? "online" : "offline"} className="size-14 text-headline-md" />
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-baseline gap-2">
              <h1 className="text-headline-xl">{profile.name}</h1>
              <span className="mono-data text-muted-foreground">@{profile.username}</span>
              <Badge mono>{profile.userId}</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={role.tone}>{role.label}</Badge>
              <Badge tone={STATE_TONE[profile.state]} dot>{profile.state}</Badge>
            </div>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-body-md text-muted-foreground">
              <span className="flex items-center gap-1"><Icon icon={Building03Icon} size={14} />{profile.department}</span>
              {profile.location && <span className="flex items-center gap-1"><Icon icon={Location01Icon} size={14} />{profile.location}</span>}
              {profile.localTime && <span className="mono-data flex items-center gap-1"><Icon icon={Clock01Icon} size={14} />{profile.localTime}</span>}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" leadingIcon={Edit02Icon} onClick={onEdit}>Edit user</Button>
          <Button variant="secondary" leadingIcon={LockPasswordIcon} onClick={onResetPassword}>Reset password</Button>
          <Button variant="secondary" leadingIcon={ShutDownIcon} onClick={onInvalidateSessions}>Invalidate sessions</Button>
          <Button variant="secondary" leadingIcon={UserBlock01Icon} className="border-destructive/40 text-destructive hover:bg-notice-danger-bg" onClick={onDeactivate}>
            Deactivate
          </Button>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1fr_22rem]">
        <div className="flex min-w-0 flex-col gap-4">
          <Card flush>
            <CardHeader title="Account & operational identity" meta={profile.ssoLabel && <Badge mono>{profile.ssoLabel}</Badge>} />
            <CardBody>
              <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {profile.fields.map((f) => (
                  <div key={f.label}>
                    <dt className="text-label-sm uppercase text-muted-foreground">{f.label}</dt>
                    <dd className={f.mono ? "mono-data" : "text-body-md font-medium"}>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </CardBody>
          </Card>

          <Card flush>
            <CardHeader title="Assigned active workload" meta={<Badge>{workload.length} active</Badge>} />
            {workload.length === 0 ? (
              <p className="p-6 text-center text-body-md text-muted-foreground">No incidents currently assigned.</p>
            ) : (
              <ul className="divide-y divide-border">
                {workload.map((w) => (
                  <li key={w.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5">
                    <span className="mono-data font-medium text-accent">{w.ticketNumber}</span>
                    <IncidentPriorityBadge priority={w.priority} display="tier" />
                    <span className="min-w-40 flex-1 truncate text-body-md">{w.title}</span>
                    <IncidentStatusBadge status={w.status} />
                    <span className="mono-data w-14 text-right text-muted-foreground">{w.age}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card flush>
            <CardHeader title="Security & authentication audit" meta={<span className="text-accent">MFA enforced</span>} />
            <ul className="flex flex-col gap-2 p-4">
              {securityEvents.map((e) => (
                <li key={e.id} className="rounded-md bg-muted/60 px-3 py-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-body-md font-medium">{e.title}</p>
                    {e.time && <span className="mono-data text-muted-foreground">{e.time}</span>}
                  </div>
                  <p className="mono-data text-muted-foreground">{e.detail}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <Card flush>
            <CardHeader title="Role & entitlements" meta="POLICY-V4" />
            <CardBody className="flex flex-col gap-3">
              <p className="rounded-md bg-muted/60 p-2.5 text-body-sm text-muted-foreground">{role.summary}</p>
              <p className="text-label-sm uppercase text-muted-foreground">Declared operational scope</p>
              <CapabilityList items={capabilities} />
            </CardBody>
          </Card>

          <Card flush>
            <CardHeader title="30-day operational SLA" />
            <CardBody className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2">
                {slaMetrics.map((m) => (
                  <div key={m.label} className="rounded-md bg-muted/60 p-2.5">
                    <p className="text-label-sm uppercase text-muted-foreground">{m.label}</p>
                    <p className={`mono-data text-headline-lg ${m.tone === "accent" ? "text-accent" : ""}`}>{m.value}</p>
                    {m.footnote && <p className="text-body-sm text-muted-foreground">{m.footnote}</p>}
                  </div>
                ))}
              </div>
              {velocity && (
                <div>
                  <p className="text-label-sm uppercase text-muted-foreground">Weekly resolution velocity</p>
                  <Sparkline values={velocity} label="Weekly resolution velocity trend" />
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

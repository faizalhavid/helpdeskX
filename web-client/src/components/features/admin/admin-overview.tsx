import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { KeyValueList, type KeyValueRow } from "@/components/ui/key-value";
import { ProgressBar, type ProgressTone } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { StatePanel } from "@/components/ui/state-panel";
import { Button } from "@/components/ui/button";
import type { ViewStatus } from "@/components/ui/view-status";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------- Metric tile */

export interface AdminMetric {
  label: string;
  value: string;
  /** Qualifier next to the value, e.g. “Provisioned”. */
  qualifier?: string;
  qualifierTone?: "accent" | "muted";
  rows?: KeyValueRow[];
}

export function AdminMetricCard({ metric, loading }: { metric: AdminMetric; loading?: boolean }) {
  return (
    <Card className="flex flex-col gap-3">
      <p className="text-label-sm uppercase text-muted-foreground">{metric.label}</p>
      {loading ? (
        <Skeleton className="h-8 w-24" />
      ) : (
        <p className="flex items-baseline gap-2">
          <span className="mono-data text-headline-xl">{metric.value}</span>
          {metric.qualifier && (
            <span className={cn("text-body-md", metric.qualifierTone === "muted" ? "text-muted-foreground" : "text-accent")}>
              {metric.qualifier}
            </span>
          )}
        </p>
      )}
      {metric.rows && !loading && <KeyValueList rows={metric.rows} inset />}
    </Card>
  );
}

/* ------------------------------------------------------ Lifecycle distribution */

export interface DistributionRow {
  id: string;
  label: string;
  /** Sub-label, e.g. “Unassigned”. */
  sublabel?: string;
  count: number;
  percent: number;
  tone: ProgressTone;
  note?: string;
  noteTone?: "ok" | "risk";
}

export interface DistributionCardProps {
  title: string;
  meta?: string;
  rows: DistributionRow[];
  footer?: React.ReactNode;
  status?: ViewStatus;
  onRetry?: () => void;
}

export function DistributionCard({ title, meta, rows, footer, status = "default", onRetry }: DistributionCardProps) {
  return (
    <Card flush>
      <CardHeader title={title} meta={meta} />
      {status === "loading" && (
        <div className="flex flex-col gap-3 p-4" aria-busy>
          {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-6 w-full" />)}
        </div>
      )}
      {status === "error" && (
        <div className="p-4">
          <StatePanel kind="error" title="Couldn’t load distribution" actions={onRetry && <Button size="compact" variant="secondary" onClick={onRetry}>Retry</Button>} />
        </div>
      )}
      {status === "empty" && <div className="p-4"><StatePanel kind="empty" title="No data in this window" description="Nothing to chart yet." /></div>}
      {status === "default" && (
        <>
          <ul className="flex flex-col gap-2 p-4">
            {rows.map((r) => (
              <li key={r.id} className="grid grid-cols-[minmax(7rem,10rem)_1fr_auto] items-center gap-3 text-body-sm">
                <span className="flex min-w-0 flex-col">
                  <span className="mono-data font-medium">{r.label}</span>
                  {r.sublabel && <span className="truncate text-muted-foreground">{r.sublabel}</span>}
                </span>
                <ProgressBar label={`${r.label} share`} value={r.percent} tone={r.tone} size="md" />
                <span className="mono-data flex items-baseline gap-2 whitespace-nowrap">
                  <span className="font-medium">{r.count}</span>
                  <span className="text-muted-foreground">{r.percent.toFixed(1)}%</span>
                  {r.note && <span className={r.noteTone === "risk" ? "text-destructive" : "text-accent"}>{r.note}</span>}
                </span>
              </li>
            ))}
          </ul>
          {footer && <div className="mono-data border-t border-border bg-muted/50 px-4 py-2.5 text-muted-foreground">{footer}</div>}
        </>
      )}
    </Card>
  );
}

/* ---------------------------------------------------------------- Audit log */

export type AuditEventKind = "ROLE_ASSIGN" | "USER_PROV" | "CAT_CREATE" | "SLA_REINDEX" | "USER_REVOKE";

const AUDIT_TONE: Record<AuditEventKind, "neutral" | "accent" | "critical"> = {
  ROLE_ASSIGN: "neutral",
  USER_PROV: "accent",
  CAT_CREATE: "neutral",
  SLA_REINDEX: "neutral",
  USER_REVOKE: "critical",
};

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  /** `Admin` / `System`. */
  origin: string;
  event: AuditEventKind;
  payload: React.ReactNode;
  traceId: string;
}

export interface AuditStreamProps {
  entries: AuditEntry[];
  status?: ViewStatus;
  /** Footer, e.g. “Showing 5 of 1,489 entries”. */
  summary?: React.ReactNode;
  pager?: React.ReactNode;
  onRetry?: () => void;
}

export function AuditStream({ entries, status = "default", summary, pager, onRetry }: AuditStreamProps) {
  return (
    <Card flush>
      <CardHeader title="Recent administrative & system audit stream" meta={<Badge mono>UTC · Immutable log</Badge>} />
      {status === "loading" && <div className="flex flex-col gap-3 p-4" aria-busy>{[0, 1, 2].map((i) => <Skeleton key={i} className="h-10 w-full" />)}</div>}
      {status === "error" && <div className="p-4"><StatePanel kind="error" title="Audit stream unavailable" actions={onRetry && <Button size="compact" variant="secondary" onClick={onRetry}>Retry</Button>} /></div>}
      {status === "empty" && <div className="p-4"><StatePanel kind="empty" title="No audit events" description="Administrative activity will be recorded here." /></div>}
      {status === "default" && (
        <>
          <ul className="divide-y divide-border">
            {entries.map((e) => (
              <li key={e.id} className="grid gap-x-4 gap-y-1 px-4 py-2.5 lg:grid-cols-[8rem_minmax(0,11rem)_8rem_minmax(0,1fr)_6rem] lg:items-center">
                <time className="mono-data text-muted-foreground">{e.timestamp}</time>
                <span className="text-body-md">
                  {e.actor} <span className="text-muted-foreground">({e.origin})</span>
                </span>
                <span><Badge tone={AUDIT_TONE[e.event]} mono>{e.event}</Badge></span>
                <span className="min-w-0 break-words text-body-md">{e.payload}</span>
                <span className="mono-data text-muted-foreground lg:text-right">{e.traceId}</span>
              </li>
            ))}
          </ul>
          {(summary || pager) && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/50 px-4 py-2.5">
              <p className="mono-data text-muted-foreground">{summary}</p>
              {pager}
            </div>
          )}
        </>
      )}
    </Card>
  );
}

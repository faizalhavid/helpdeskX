import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProgressBar, type ProgressTone } from "@/components/ui/progress";
import { Table, TBody, Td, Th, THead, Tr } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  AGENTS,
  BREACH_FACTORS,
  DOMAINS,
  PRIORITY_ROWS,
  TOTAL_INCIDENTS,
  type PriorityRow,
} from "./analytics-data";
import { toneText } from "./kpi-card";
import { Panel } from "./panel";

const fmt = new Intl.NumberFormat("en-US");

const BAR_TONE: Record<PriorityRow["bar"], ProgressTone> = {
  critical: "critical",
  primary: "primary",
  accent: "accent",
  muted: "muted",
};
const BAR_SWATCH: Record<PriorityRow["bar"], string> = {
  critical: "bg-destructive",
  primary: "bg-primary",
  accent: "bg-accent",
  muted: "bg-muted-foreground/50",
};

/** Volume + MTTR per priority tier, with root-cause summary for breaches. */
export function PriorityBreakdown() {
  const breached = BREACH_FACTORS.reduce((n, f) => n + Number(/\((\d+)\)/.exec(f.share)?.[1] ?? 0), 0);
  return (
    <Panel
      title="Priority & MTTR Breakdown"
      description="Volume count & resolution benchmarks"
      meta={
        <Badge tone="neutral" mono className="normal-case">
          {fmt.format(TOTAL_INCIDENTS)} Total
        </Badge>
      }
      footer={
        <section aria-label="Root breach factors" className="rounded-md bg-muted/60 p-2.5">
          <h3 className="mb-1 text-label-sm font-semibold uppercase">
            Root Breach Factors ({breached} Breached)
          </h3>
          <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-foreground">
            {BREACH_FACTORS.map((f) => (
              <div key={f.label} className="flex justify-between gap-2">
                <dt>{f.label}:</dt>
                <dd className="mono-data font-semibold">{f.share}</dd>
              </div>
            ))}
          </dl>
        </section>
      }
    >
      <ul className="flex flex-col gap-4">
        {PRIORITY_ROWS.map((r) => (
          <li key={r.priority}>
            <div className="mb-1 flex flex-wrap items-center justify-between gap-x-3 text-body-sm">
              <span className="flex items-center gap-2">
                <span aria-hidden className={cn("size-2", BAR_SWATCH[r.bar])} />
                <span className="font-semibold">
                  {r.tier} {r.label}
                </span>
                <span className="mono-data text-label-sm text-muted-foreground">({r.count} inc)</span>
              </span>
              <span className="flex items-center gap-2">
                <span className={cn("mono-data text-label-sm font-semibold", toneText[r.mttrTone])}>
                  MTTR: {r.mttr}
                </span>
                <span className="mono-data text-label-sm text-accent">{r.sla}</span>
              </span>
            </div>
            <ProgressBar
              value={r.count}
              max={TOTAL_INCIDENTS}
              tone={BAR_TONE[r.bar]}
              label={`${r.tier} ${r.label}: ${r.count} of ${TOTAL_INCIDENTS} incidents`}
            />
            <div className="mt-0.5 flex justify-between gap-2 text-label-sm text-muted-foreground">
              <span>{r.goal}</span>
              <span className="text-right">{r.note}</span>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/** Share of incidents per infrastructure domain. */
export function DomainDistribution() {
  return (
    <Panel
      title="Incidents by Infrastructure Domain"
      description="Functional distribution across company components"
      footer={
        <p className="flex flex-wrap items-center justify-between gap-x-3">
          <span>
            Highest MTTR domain:{" "}
            <strong className="font-semibold text-foreground">Kubernetes / Cloud (58m)</strong>
          </span>
          <span>
            Lowest: <strong className="font-semibold text-foreground">IAM (14m)</strong>
          </span>
        </p>
      }
    >
      <ul className="flex flex-col gap-3">
        {DOMAINS.map((d) => (
          <li key={d.label}>
            <div className="mb-1 flex justify-between gap-3 text-body-sm">
              <span className="font-medium">{d.label}</span>
              <span className="mono-data text-muted-foreground">
                {d.count} inc <span className="font-normal">({d.share}%)</span>
              </span>
            </div>
            <ProgressBar
              size="sm"
              value={d.share}
              tone={d.bar === "primary" ? "primary" : d.bar}
              label={`${d.label}: ${d.count} incidents, ${d.share}%`}
            />
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/** Per-agent throughput and SLA table. */
export function AgentEfficiency() {
  const rate = (v: boolean) => (v ? "text-accent font-medium" : "");
  return (
    <Panel
      title="Agent Resolution Efficiency & Shift Velocity"
      description="Individual tier throughput, first-response latency, and SLA compliance rate."
      meta={
        <Badge tone="accent" mono className="normal-case">
          {AGENTS.length} Active Shift Agents
        </Badge>
      }
      footer={
        <p className="flex items-center justify-between gap-3">
          <span>
            Team aggregate response velocity:{" "}
            <strong className="mono-data font-semibold text-accent">2m 04s</strong>
          </span>
          <Button variant="ghost" size="compact" trailingIcon={ArrowRight01Icon} className="text-accent">
            View Shift Rosters
          </Button>
        </p>
      }
    >
      <Table>
        <THead className="bg-transparent">
          <tr className="border-b border-border">
            <Th className="px-1">Agent / Operator</Th>
            <Th className="px-1">Assigned Tier</Th>
            <Th className="px-1 text-right">Resolved</Th>
            <Th className="px-1 text-right">Avg Response</Th>
            <Th className="px-1 text-right">Avg MTTR</Th>
            <Th className="px-1 text-right">SLA %</Th>
          </tr>
        </THead>
        <TBody>
          {AGENTS.map((a) => (
            <Tr key={a.name} className="h-11">
              <Td className="px-1">
                <span className="flex items-center gap-2">
                  <Avatar name={a.name} size="sm" />
                  <span className="leading-tight">
                    <span className="block font-medium">{a.name}</span>
                    <span className="text-label-sm text-muted-foreground">{a.role}</span>
                  </span>
                </span>
              </Td>
              <Td className="px-1">
                <Badge tone={a.escalation ? "accent" : "neutral"} mono className="normal-case">
                  {a.tier}
                </Badge>
              </Td>
              <Td mono className="px-1 text-right font-medium">
                {a.resolved}
              </Td>
              <Td mono className={cn("px-1 text-right", rate(a.fastResponse))}>
                {a.avgResponse}
              </Td>
              <Td mono className="px-1 text-right">
                {a.avgMttr}
              </Td>
              <Td mono className={cn("px-1 text-right font-semibold", a.slaStrong && "text-accent")}>
                {a.sla}
              </Td>
            </Tr>
          ))}
        </TBody>
      </Table>
    </Panel>
  );
}

import type { Metadata } from "next";
import { CheckmarkBadge01Icon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { PageContainer } from "@/components/layout/page-container";
import { AuditLog } from "@/components/features/analytics/audit-log";
import {
  AgentEfficiency,
  DomainDistribution,
  PriorityBreakdown,
} from "@/components/features/analytics/breakdown-panels";
import { CREATED_PER_DAY, KPIS, RESOLVED_PER_DAY, TREND_STATS } from "@/components/features/analytics/analytics-data";
import { DashboardToolbar } from "@/components/features/analytics/dashboard-toolbar";
import { KpiCard, toneText } from "@/components/features/analytics/kpi-card";
import { Panel } from "@/components/features/analytics/panel";
import { TrendChart } from "@/components/features/analytics/trend-chart";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Incident Analytics & SLA Reporting" };

export default function DashboardPage() {
  return (
    <>
      <header className="border-b border-border bg-card">
        <PageContainer className="flex flex-col justify-between gap-3 py-3 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-headline-lg">Incident Analytics &amp; SLA Reporting</h1>
              <Badge tone="accent" mono>
                Prod Telemetry v4.2
              </Badge>
            </div>
            <p className="mt-0.5 text-body-sm text-muted-foreground">
              Aggregated incident metrics, MTTR trends, SLA compliance, and dispatch throughput
              across Tier 1 / Tier 2 operations.
            </p>
          </div>
          <DashboardToolbar />
        </PageContainer>
      </header>

      <PageContainer className="flex flex-col gap-4 py-4">
        <section aria-label="Key metrics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {KPIS.map((k) => (
            <KpiCard key={k.id} kpi={k} />
          ))}
        </section>

        <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
          <Panel
            className="xl:col-span-2"
            title="Incident Inflow vs. Resolution Velocity"
            description="Daily volume comparison: new incoming reports vs. confirmed resolved tickets across all tiers."
            footer={
              <dl className="grid grid-cols-1 gap-2 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
                {TREND_STATS.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd className={cn("mono-data text-body-md font-semibold", toneText[s.tone])}>
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            }
          >
            <TrendChart created={CREATED_PER_DAY} resolved={RESOLVED_PER_DAY} />
          </Panel>

          <PriorityBreakdown />
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="lg:col-span-5 [&>*]:h-full">
            <DomainDistribution />
          </div>
          <div className="lg:col-span-7 [&>*]:h-full">
            <AgentEfficiency />
          </div>
        </div>

        <AuditLog />

        <Card className="flex flex-col justify-between gap-2 bg-muted/50 py-2.5 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2 text-label-sm text-muted-foreground">
            <Icon icon={CheckmarkBadge01Icon} size={16} className="text-accent" />
            SOC2 Type II &amp; ISO 27001 ITIL-v4 Compliance Verified. SLA metrics audited
            continuously against upstream Telemetry collectors.
          </p>
          <p className="flex shrink-0 items-center gap-3 text-label-sm">
            <span className="text-muted-foreground">Export Raw Audit Bundle (JSON)</span>
            <span aria-hidden className="text-border">
              •
            </span>
            <span className="text-muted-foreground">Config SLA Policies</span>
          </p>
        </Card>
      </PageContainer>
    </>
  );
}

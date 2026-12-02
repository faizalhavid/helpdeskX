/**
 * Mock telemetry for the analytics dashboard (from the Stitch screen
 * "Incident Analytics & Reporting Dashboard"). Replace with API data when the
 * reporting endpoints exist; component props are shaped so only this file changes.
 */

import type { IncidentPriorityValue } from "@/components/features/incident/types";

export type Tone = "default" | "accent" | "critical" | "muted";

/* ── KPI cards ─────────────────────────────────────────────────────────── */

export interface KpiFooterItem {
  prefix?: string;
  value: string;
  suffix?: string;
  tone: Tone;
}

export interface KpiData {
  id: string;
  label: string;
  value: string;
  /** Text beside the value. */
  context: string;
  contextTone: Tone;
  /** Trend chip, top-right. */
  delta?: { text: string; direction: "up" | "down" };
  /** Static target chip, top-right (used instead of `delta`). */
  target?: string;
  footer: KpiFooterItem[];
}

export const KPIS: KpiData[] = [
  {
    id: "volume",
    label: "Incident Volume",
    value: "1,284",
    context: "vs 1,232 prev",
    contextTone: "muted",
    delta: { text: "+4.2%", direction: "up" },
    footer: [
      { value: "1,242", suffix: " Resolved", tone: "accent" },
      { value: "42", suffix: " Active", tone: "critical" },
      { value: "96.7% Closed", tone: "muted" },
    ],
  },
  {
    id: "mttr",
    label: "Mean Time to Resolve",
    value: "38m 14s",
    context: "SLA Target <60m",
    contextTone: "accent",
    delta: { text: "-12m 30s", direction: "down" },
    footer: [
      { prefix: "P1 Critical: ", value: "18m", tone: "critical" },
      { prefix: "P2 High: ", value: "44m", tone: "default" },
      { value: "P3: 2.1h", tone: "muted" },
    ],
  },
  {
    id: "sla",
    label: "SLA Compliance Rate",
    value: "99.18%",
    context: "+0.4% MoM",
    contextTone: "accent",
    target: "Target ≥ 98.5%",
    footer: [
      { value: "1,274", suffix: " Compliant", tone: "accent" },
      { value: "10", suffix: " Breached", tone: "critical" },
      { value: "0 P1 breaches", tone: "muted" },
    ],
  },
  {
    id: "ftr",
    label: "First Touch Resolution",
    value: "76.4%",
    context: "Target ≥ 72%",
    contextTone: "muted",
    delta: { text: "+2.1%", direction: "up" },
    footer: [
      { prefix: "L1 Deflection: ", value: "88.1%", tone: "accent" },
      { prefix: "Escalated: ", value: "11.9%", tone: "default" },
    ],
  },
];

/* ── Inflow vs resolution trend (30 days, Apr 15 → May 14, 2025) ─────────── */

export const TREND_START = { year: 2025, monthIndex: 3, day: 15 } as const;

export const CREATED_PER_DAY = [
  31, 32, 37, 34, 40, 33, 26, 25, 39, 47, 43, 50, 42, 34, 30, 41, 50, 57, 46, 49,
  53, 45, 39, 51, 54, 48, 52, 44, 47, 50,
];

export const RESOLVED_PER_DAY = [
  30, 32, 35, 34, 38, 33, 26, 24, 37, 45, 44, 48, 42, 34, 29, 40, 49, 57, 46, 47,
  52, 44, 38, 49, 53, 47, 50, 43, 46, 50,
];

export const TREND_STATS = [
  { label: "Backlog Clearance Delta", value: "+18 Tickets", tone: "accent" as Tone },
  { label: "Busiest Inflow Hour", value: "14:00 - 15:30 UTC", tone: "default" as Tone },
  { label: "Weekend Triage Deflection", value: "91.4% Automated", tone: "default" as Tone },
];

/* ── Priority & MTTR breakdown ──────────────────────────────────────────── */

export const TOTAL_INCIDENTS = 1284;

export interface PriorityRow {
  priority: IncidentPriorityValue;
  tier: string;
  label: string;
  count: number;
  mttr: string;
  mttrTone: Tone;
  sla: string;
  goal: string;
  note: string;
  bar: "critical" | "primary" | "accent" | "muted";
}

export const PRIORITY_ROWS: PriorityRow[] = [
  {
    priority: "CRITICAL",
    tier: "P1",
    label: "Critical",
    count: 24,
    mttr: "18m",
    mttrTone: "critical",
    sla: "100% SLA",
    goal: "Goal: <30m",
    note: "All 24 restored without breach",
    bar: "critical",
  },
  {
    priority: "HIGH",
    tier: "P2",
    label: "High",
    count: 142,
    mttr: "44m",
    mttrTone: "default",
    sla: "99.3% SLA",
    goal: "Goal: <2h",
    note: "1 breach (Escalated hardware)",
    bar: "primary",
  },
  {
    priority: "MEDIUM",
    tier: "P3",
    label: "Medium",
    count: 618,
    mttr: "2.1h",
    mttrTone: "default",
    sla: "99.2% SLA",
    goal: "Goal: <8h",
    note: "5 breaches (Third-party API lag)",
    bar: "accent",
  },
  {
    priority: "LOW",
    tier: "P4",
    label: "Low",
    count: 500,
    mttr: "5.4h",
    mttrTone: "default",
    sla: "99.2% SLA",
    goal: "Goal: <24h",
    note: "4 breaches (Deferred maintenance)",
    bar: "muted",
  },
];

export const BREACH_FACTORS = [
  { label: "Vendor SLA Lag", share: "40% (4)" },
  { label: "Diagnostics", share: "30% (3)" },
  { label: "Night Handoff", share: "20% (2)" },
  { label: "Telemetry Latency", share: "10% (1)" },
];

/* ── Domains ─────────────────────────────────────────────────────────────── */

export interface DomainRow {
  label: string;
  count: number;
  /** Share of total, percent. */
  share: number;
  bar: "accent" | "primary" | "muted";
}

export const DOMAINS: DomainRow[] = [
  { label: "Network & Edge Gateway", count: 312, share: 24.3, bar: "accent" },
  { label: "Identity, IAM & SSO", count: 294, share: 22.9, bar: "accent" },
  { label: "Corporate Apps & Workspace", count: 280, share: 21.8, bar: "accent" },
  { label: "Kubernetes & Cloud Infra", count: 210, share: 16.4, bar: "primary" },
  { label: "End-User Hardware & Peripherals", count: 134, share: 10.4, bar: "muted" },
  { label: "Database, SAP & ERP", count: 54, share: 4.2, bar: "muted" },
];

/* ── Agents ──────────────────────────────────────────────────────────────── */

export interface AgentRow {
  name: string;
  role: string;
  tier: string;
  escalation: boolean;
  resolved: number;
  avgResponse: string;
  fastResponse: boolean;
  avgMttr: string;
  sla: string;
  slaStrong: boolean;
}

export const AGENTS: AgentRow[] = [
  { name: "Marcus Reed", role: "Lead Triage", tier: "Tier 1 Senior", escalation: false, resolved: 142, avgResponse: "1m 12s", fastResponse: true, avgMttr: "16m 04s", sla: "99.4%", slaStrong: true },
  { name: "Sarah Chen", role: "Escalations", tier: "Tier 2 Esc.", escalation: true, resolved: 84, avgResponse: "4m 20s", fastResponse: false, avgMttr: "42m 10s", sla: "98.8%", slaStrong: true },
  { name: "Elena Rostova", role: "Frontline Agent", tier: "Tier 1 Core", escalation: false, resolved: 118, avgResponse: "1m 45s", fastResponse: true, avgMttr: "22m 30s", sla: "99.1%", slaStrong: true },
  { name: "Alex Mercer", role: "SRE / Infra", tier: "Tier 2 SRE", escalation: false, resolved: 62, avgResponse: "6m 10s", fastResponse: false, avgMttr: "54m 15s", sla: "97.6%", slaStrong: false },
];

/* ── Audit log ───────────────────────────────────────────────────────────── */

export type SlaState = "compliant" | "breached" | "at-risk";
export type DomainKey = "network" | "identity" | "apps" | "cloud" | "hardware" | "database";

export interface AuditRow {
  id: string;
  ticketNumber: string;
  title: string;
  category: string;
  domain: DomainKey;
  priority: IncidentPriorityValue;
  agent: string;
  duration: string;
  sla: SlaState;
  slaText: string;
  delta: string;
}

export const AUDIT_ROWS: AuditRow[] = [
  { id: "INC-0046", ticketNumber: "INC-0046", title: "us-east-1 VPC peering router route flap", category: "Cloud / Network", domain: "cloud", priority: "CRITICAL", agent: "Alex Mercer (L2)", duration: "18m 22s", sla: "compliant", slaText: "Compliant (30m target)", delta: "-11m 38s" },
  { id: "INC-0042", ticketNumber: "INC-0042", title: "Okta SCIM token invalidation on developer group sync", category: "IAM & Security", domain: "identity", priority: "HIGH", agent: "Marcus Reed (L1)", duration: "34m 10s", sla: "compliant", slaText: "Compliant (2h target)", delta: "-85m 50s" },
  { id: "INC-0044", ticketNumber: "INC-0044", title: "Staging Redis replica node latency degradation", category: "Database / ERP", domain: "database", priority: "MEDIUM", agent: "Sarah Chen (L2)", duration: "1h 45m", sla: "compliant", slaText: "Compliant (8h target)", delta: "-6h 15m" },
  { id: "INC-0048", ticketNumber: "INC-0048", title: "Austin branch core switch PoE hardware fault", category: "Hardware / Net", domain: "hardware", priority: "HIGH", agent: "Field Vendor (Cisco)", duration: "3h 12m", sla: "breached", slaText: "Breached (+72m)", delta: "+1h 12m" },
  { id: "INC-0043", ticketNumber: "INC-0043", title: "Google Workspace SPF/DKIM validation warning on HR subdomain", category: "Workspace & Apps", domain: "apps", priority: "MEDIUM", agent: "Elena Rostova (L1)", duration: "48m 10s", sla: "compliant", slaText: "Compliant", delta: "-7h 11m" },
  { id: "INC-0038", ticketNumber: "INC-0038", title: "Zscaler client certificate renewal for remote contractors", category: "Identity & Network", domain: "network", priority: "LOW", agent: "Marcus Reed (L1)", duration: "3h 24m", sla: "compliant", slaText: "Compliant", delta: "-20h 36m" },
  { id: "INC-0036", ticketNumber: "INC-0036", title: "Provisioning 2x replacement YubiKey security keys (Marketing)", category: "Hardware", domain: "hardware", priority: "LOW", agent: "Elena Rostova (L1)", duration: "1h 05m", sla: "compliant", slaText: "Compliant", delta: "-22h 55m" },
];

export const AUDIT_TOTAL = 1284;
export const AUDIT_PAGE_SIZE = 7;

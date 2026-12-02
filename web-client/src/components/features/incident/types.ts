/**
 * UI-level incident types for presentational components.
 *
 * These intentionally do NOT import `src/types/incidents`: the API enum there
 * differs from the Stitch design (e.g. `IN_PROGRESS = 'PROGRESS'`, `CANCELED`
 * vs the design's `CLOSED`). An adapter (API model → `IncidentRowData`) should
 * live next to the data layer when pages are integrated.
 */

export const INCIDENT_STATUSES = [
  "NEW",
  "ASSIGNED",
  "IN_PROGRESS",
  "PENDING",
  "RESOLVED",
  "CLOSED",
] as const;
export type IncidentStatusValue = (typeof INCIDENT_STATUSES)[number];

export const INCIDENT_PRIORITIES = ["LOW", "MEDIUM", "HIGH", "CRITICAL"] as const;
export type IncidentPriorityValue = (typeof INCIDENT_PRIORITIES)[number];

export interface IncidentPerson {
  name: string;
  /** Team / department / role line. */
  subtitle?: string;
}

export interface IncidentRowData {
  /** Internal id (stable React key). */
  id: string;
  /** Display ticket key, e.g. `INC-0042`. */
  ticketNumber: string;
  title: string;
  category: string;
  status: IncidentStatusValue;
  priority: IncidentPriorityValue;
  requester: IncidentPerson;
  /** `null` = unassigned. */
  assignee: IncidentPerson | null;
  /** Human-readable age or SLA string, e.g. `18m`, `52m left`. */
  age?: string;
}

export const STATUS_LABEL: Record<IncidentStatusValue, string> = {
  NEW: "New",
  ASSIGNED: "Assigned",
  IN_PROGRESS: "In progress",
  PENDING: "Pending",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
};

export const PRIORITY_LABEL: Record<IncidentPriorityValue, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  CRITICAL: "Critical",
};

/** P-tier shorthand used in dashboards (P1 = critical). */
export const PRIORITY_TIER: Record<IncidentPriorityValue, string> = {
  CRITICAL: "P1",
  HIGH: "P2",
  MEDIUM: "P3",
  LOW: "P4",
};

export type { ViewStatus } from "@/components/ui/view-status";

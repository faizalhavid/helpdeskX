import type { BadgeTone } from "@/components/ui/badge";

/** UI-level user types. An adapter maps the API model onto these at integration time. */

export type UserRole = "REQUESTER" | "AGENT_L1" | "AGENT_L2" | "ADMIN";
export type UserActiveState = "ACTIVE" | "SUSPENDED" | "INACTIVE";

export const ROLE_ORDER: UserRole[] = ["REQUESTER", "AGENT_L1", "AGENT_L2", "ADMIN"];

export interface RoleMeta {
  /** Display name. */
  label: string;
  /** RBAC tier (0–3). */
  tier: number;
  tone: BadgeTone;
  /** One-sentence responsibility summary shown on role pickers. */
  summary: string;
  /** Mono capability shorthand. */
  capabilityTag: string;
}

export const ROLE_META: Record<UserRole, RoleMeta> = {
  REQUESTER: {
    label: "Requester",
    tier: 0,
    tone: "new",
    summary:
      "Standard internal employee. Can submit incidents, monitor status, and inspect updates on self-owned tickets.",
    capabilityTag: "Read-Self • Write-Ticket",
  },
  AGENT_L1: {
    label: "L1 Support Agent",
    tier: 1,
    tone: "assigned",
    summary:
      "First-line technical responder. Can triage unassigned queues, append internal investigation notes, and delegate.",
    capabilityTag: "Queue-RW • Notes-Private",
  },
  AGENT_L2: {
    label: "L2 Senior Engineer",
    tier: 2,
    tone: "in-progress",
    summary:
      "Advanced technical lead. Manages Sev-1/Sev-2 incident wars, infrastructure changes, and post-mortems.",
    capabilityTag: "Sev1-Override • WarRoom-Host",
  },
  ADMIN: {
    label: "System Administrator",
    tier: 3,
    tone: "dark",
    summary:
      "Full orchestration capacity. Manages user lifecycles, global SLA configurations, RBAC policies, and audit retention.",
    capabilityTag: "Root-Admin • Audit-Full",
  },
};

export const STATE_TONE: Record<UserActiveState, BadgeTone> = {
  ACTIVE: "resolved",
  SUSPENDED: "critical",
  INACTIVE: "closed",
};

export interface UserRowData {
  id: string;
  name: string;
  /** Corporate email (mono). */
  email: string;
  role: UserRole;
  department: string;
  state: UserActiveState;
  /** Display string, e.g. `2h ago`. */
  lastActive?: string;
  /** Display date, e.g. `2024-01-15`. */
  createdAt?: string;
}

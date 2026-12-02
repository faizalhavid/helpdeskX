import {
  ComputerIcon,
  Mail01Icon,
  CommandLineIcon,
  Wifi01Icon,
  Database01Icon,
  Folder01Icon,
} from "@hugeicons/core-free-icons";
import type { SelectOption } from "@/components/ui/select";
import type { AuditEntry, DistributionRow } from "@/components/features/admin/admin-overview";
import type { CategoryRowData } from "@/components/features/admin/category-table";
import type { AgentLogEntry, ThreadMessage } from "@/components/features/mobile/mobile-incident-detail";
import type { DomainOption } from "@/components/features/mobile/mobile-create-incident";
import type { AgentQueueIncident } from "@/components/features/mobile/agent-queue-card";
import type { RequesterIncident } from "@/components/features/mobile/requester-incident-card";
import type { RoleCardData } from "@/components/features/user/role-card";
import type { AssignedIncident, SecurityEvent, SlaMetric, UserProfile } from "@/components/features/user/user-detail";
import type { Capability } from "@/components/features/user/capability-list";
import type { UserRowData } from "@/components/features/user/types";

/** Extra mock data for the admin / mobile / UX-state showcase sections. */

export const departments: SelectOption[] = [
  { value: "netops", label: "Network Engineering" },
  { value: "itops", label: "IT Operations & SRE" },
  { value: "finops", label: "FinOps" },
  { value: "eng", label: "Engineering" },
];

export const directoryUsers: UserRowData[] = [
  { id: "u1", name: "Marcus Reed", email: "m.reed@enterprise.internal", role: "ADMIN", department: "IT Operations", state: "ACTIVE", lastActive: "2m ago", createdAt: "2023-11-02" },
  { id: "u2", name: "Sarah Chen", email: "s.chen@enterprise.internal", role: "AGENT_L2", department: "Network Eng.", state: "ACTIVE", lastActive: "14m ago", createdAt: "2024-01-15" },
  { id: "u3", name: "Alex Mercer", email: "a.mercer@enterprise.internal", role: "AGENT_L2", department: "SRE / Cloud", state: "ACTIVE", lastActive: "40m ago", createdAt: "2024-02-20" },
  { id: "u4", name: "Elena Rostova", email: "e.rostova@enterprise.internal", role: "REQUESTER", department: "FinOps", state: "ACTIVE", lastActive: "1h ago", createdAt: "2024-03-09" },
  { id: "u5", name: "Robert Sterling", email: "r.sterling@enterprise.internal", role: "AGENT_L1", department: "Service Desk", state: "SUSPENDED", lastActive: "3d ago", createdAt: "2024-04-12" },
  { id: "u6", name: "Thomas Hayes", email: "t.hayes@enterprise.internal", role: "REQUESTER", department: "Engineering", state: "INACTIVE", lastActive: "30d ago", createdAt: "2024-05-01" },
];

export const reassignOptions: SelectOption[] = [
  { value: "marcus", label: "Marcus Reed (L1 Senior Triage)" },
  { value: "pool", label: "Triage pool (unassigned)" },
];

export const roleCards: RoleCardData[] = [
  {
    role: "ADMIN",
    domain: "System Governance",
    landing: "/admin/overview",
    userCount: 2,
    share: "1.4%",
    description: "Full administrative authority over platform configuration, user provisioning, incident categories and immutable audit logs.",
    capabilities: [
      { label: "Manage users, assign roles and configure SCIM/SSO directory sync", allowed: true },
      { label: "Create, edit and deprecate incident taxonomies", allowed: true },
      { label: "View immutable audit logs and export compliance records", allowed: true },
    ],
    assignees: ["Marcus Vance (You)", "Marcus Reed"],
  },
  {
    role: "AGENT_L2",
    domain: "Technical Escalation",
    landing: "/ops/escalations",
    userCount: 6,
    share: "4.2%",
    description: "Specialized engineering responders managing escalated, complex outages and critical P1/P2 incidents.",
    capabilities: [
      { label: "Full operational triage on the L2 escalated stream", allowed: true },
      { label: "Take ticket ownership directly from the L1 queue", allowed: true },
      { label: "Cannot access administrative consoles or modify taxonomy", allowed: false },
    ],
    assignees: ["Sarah Chen", "Alex Mercer"],
    more: 4,
  },
  {
    role: "AGENT_L1",
    domain: "Frontline Triage",
    landing: "/ops/incident-queue",
    userCount: 28,
    share: "19.7%",
    description: "Frontline responders handling incident ingestion, qualification and resolution of routine tickets.",
    capabilities: [
      { label: "Access the incident queue and primary triage dashboard", allowed: true },
      { label: "Escalate complex issues to L2 with mandatory handover notes", allowed: true },
      { label: "Cannot access administrative consoles or export audit logs", allowed: false },
    ],
    assignees: ["David Kim", "Elena Rostova"],
    more: 26,
  },
  {
    role: "REQUESTER",
    domain: "Internal Employee",
    landing: "/portal/my-tickets",
    userCount: 112,
    share: "78.9%",
    description: "Internal employees reporting technical impediments and tracking their own ticket progression.",
    capabilities: [
      { label: "Submit new incidents via the self-service portal", allowed: true },
      { label: "Confirm ticket resolution or self-cancel unneeded requests", allowed: true },
      { label: "Strict isolation: cannot inspect incidents authored by others", allowed: false },
    ],
    assignees: ["Jason Vance", "Rachel Green"],
    more: 110,
  },
];

export const categoryRows: CategoryRowData[] = [
  { id: "c1", code: "NET-CORE", name: "Network & Connectivity", description: "Core routing, switches, VPN tunnels and wireless infrastructure.", activeTickets: 14, active: true, icon: Wifi01Icon },
  { id: "c2", code: "IAM-AUTH", name: "Identity & Access", description: "SSO, Okta, Active Directory, MFA tokens and corporate access.", activeTickets: 9, active: true, icon: CommandLineIcon },
  { id: "c3", code: "APP-CORP", name: "Corporate Apps & Email", description: "Exchange Online, Microsoft 365, Slack, Zoom and collaboration suites.", activeTickets: 11, active: true, icon: Mail01Icon },
  { id: "c4", code: "HW-PERIPH", name: "Hardware & Workstations", description: "Laptops, external displays, USB-C docks and keyboards.", activeTickets: 5, active: true, icon: ComputerIcon },
  { id: "c5", code: "DEV-INFRA", name: "Dev & Cloud Infra", description: "GitLab CI runners, AWS clusters and staging databases.", activeTickets: 3, active: true, icon: Folder01Icon },
  { id: "c6", code: "DATA-DB", name: "Database & ERP", description: "SAP payroll feeds, production Redis cache and warehouses.", activeTickets: 0, active: false, icon: Database01Icon },
];

export const queueOptions: SelectOption[] = [
  { value: "l1", label: "L1 Triage" },
  { value: "l2", label: "L2 Senior Engineering" },
];
export const priorityOptions: SelectOption[] = [
  { value: "P1", label: "P1 - Critical (30m SLA)" },
  { value: "P2", label: "P2 - High Urgency (2hr SLA)" },
  { value: "P3", label: "P3 - Medium (4hr SLA)" },
];

export const lifecycleRows: DistributionRow[] = [
  { id: "new", label: "NEW", sublabel: "Unassigned", count: 14, percent: 33.3, tone: "slate", note: "Within SLA", noteTone: "ok" },
  { id: "assigned", label: "ASSIGNED", sublabel: "Triage queue", count: 8, percent: 19, tone: "primary", note: "Within SLA", noteTone: "ok" },
  { id: "prog", label: "IN_PROGRESS", sublabel: "Active remediation", count: 12, percent: 28.6, tone: "accent", note: "Within SLA", noteTone: "ok" },
  { id: "pend", label: "PENDING", sublabel: "Vendor / requester", count: 8, percent: 19, tone: "primary", note: "1 breach risk", noteTone: "risk" },
];

export const auditEntries: AuditEntry[] = [
  { id: "a1", timestamp: "10:14:22 UTC", actor: "Marcus Reed", origin: "Admin", event: "ROLE_ASSIGN", payload: "Updated authorization role for s.chen@enterprise.internal → L2 Senior Escalation Agent", traceId: "trx-89104" },
  { id: "a2", timestamp: "09:42:08 UTC", actor: "Okta SCIM Sync", origin: "System", event: "USER_PROV", payload: "Provisioned david.kim@enterprise.internal (default role: Requester)", traceId: "trx-89088" },
  { id: "a3", timestamp: "08:30:15 UTC", actor: "Marcus Reed", origin: "Admin", event: "CAT_CREATE", payload: "Created incident category “Cloud Infrastructure / AWS” with default P2 SLA", traceId: "trx-89021" },
  { id: "a4", timestamp: "Yesterday 18:22", actor: "LDAP Sync Agent", origin: "System", event: "USER_REVOKE", payload: "Deactivated j.doe@enterprise.internal on LDAP departure event", traceId: "trx-88719" },
];

export const sarahProfile: UserProfile = {
  name: "Sarah Chen",
  username: "schen",
  userId: "USR-0019",
  role: "AGENT_L2",
  state: "ACTIVE",
  department: "Network Engineering",
  location: "Sydney Datacenter (SYD-02)",
  localTime: "14:28",
  ssoLabel: "SSO: OKTA_FEDERATED",
  fields: [
    { label: "Full legal name", value: "Sarah Chen" },
    { label: "Corporate email", value: "s.chen@enterprise.internal", mono: true },
    { label: "Assigned escalation tier", value: "Tier 2 (L2 Network & Systems)" },
    { label: "Internal telecom ext.", value: "ext. 8104", mono: true },
    { label: "Datacenter / floor access", value: "SYD-02 / MDF & Server Pods A-D" },
    { label: "Working shift", value: "APAC Core (07:00 – 16:00 AEST)" },
  ],
};

export const sarahCaps: Capability[] = [
  { label: "Claim and triage unassigned queue incidents", allowed: true },
  { label: "Resolve and permanently close L1/L2 incident tickets", allowed: true },
  { label: "Write internal technical notes and trigger runbooks", allowed: true },
  { label: "Access global administration console (admins only)", allowed: false },
  { label: "Modify global taxonomy categories or routing rules", allowed: false },
];

export const sarahWorkload: AssignedIncident[] = [
  { id: "w1", ticketNumber: "INC-0042", priority: "CRITICAL", title: "Core switch stack offline in Building B", status: "IN_PROGRESS", age: "42m" },
  { id: "w2", ticketNumber: "INC-0048", priority: "HIGH", title: "Payroll export job timing out with 504", status: "ASSIGNED", age: "2h 15m" },
  { id: "w3", ticketNumber: "INC-0031", priority: "MEDIUM", title: "Request for dual external monitor USB-C dock", status: "ASSIGNED", age: "1d 04h" },
];

export const sarahSla: SlaMetric[] = [
  { label: "Tickets handled", value: "64", footnote: "+12% vs last month" },
  { label: "SLA adherence", value: "98.4%", footnote: "Target: >95.0%", tone: "accent" },
  { label: "Avg MTTR", value: "1h 42m", footnote: "Peer benchmark: 2h 15m" },
  { label: "Requester CSAT", value: "4.9", footnote: "From 38 reviews" },
];

export const sarahSecurity: SecurityEvent[] = [
  { id: "s1", title: "Active session: Sydney Corporate Gateway", detail: "IP 10.240.12.84 · Okta SSO WebAuthn", time: "Today 08:04 UTC" },
  { id: "s2", title: "Password rotation compliance", detail: "Standard 90-day policy (next expiry in 48 days)", time: "Updated 42d ago" },
];

export const sarahVelocity = [3, 4, 3.6, 5, 4.4, 5.8, 5.2, 6.1];

/* ----------------------------- mobile ----------------------------- */

export const requesterIncidents: RequesterIncident[] = [
  { id: "r1", ticketNumber: "INC-0038", title: "VPN connection drops intermittently during video calls", priority: "HIGH", status: "PENDING", handler: "Elena Rostova", updated: "42m ago", needsAction: true },
  { id: "r2", ticketNumber: "INC-0043", title: "Unable to access corporate email via desktop Outlook client", priority: "HIGH", status: "IN_PROGRESS", handler: "Marcus Reed (L1 Ops)", updated: "18m ago", progress: 60 },
  { id: "r3", ticketNumber: "INC-0031", title: "Request for dual external monitor USB-C dock adapter", priority: "MEDIUM", status: "ASSIGNED", handler: "Hardware Depot Queue", handlerKind: "queue", updated: "3h ago" },
  { id: "r4", ticketNumber: "INC-0019", title: "Provision read-only access to Looker Q2 dashboard", priority: "LOW", status: "RESOLVED", handler: "Identity & Access Sys", handlerKind: "queue", updated: "Yesterday" },
];

export const agentQueue: AgentQueueIncident[] = [
  { id: "q1", ticketNumber: "INC-0046", title: "Core auth service flapping (Okta SSO failures)", summary: "Multiple token renewal handshakes rejected globally. L1 queue overflow expected.", priority: "CRITICAL", status: "NEW", slaLabel: "in 12m", slaUrgent: true },
  { id: "q2", ticketNumber: "INC-0042", title: "Core switch stack offline in Building B - MDF", summary: "48 port POE array unresponsive post power maintenance.", priority: "CRITICAL", status: "IN_PROGRESS", slaLabel: "1h 40m", assignee: "Marcus Reed" },
  { id: "q3", ticketNumber: "INC-0044", title: "VPN gateway tunnel dropping connections", summary: "IKEv2 renegotiation timeout spikes on West US endpoints.", priority: "HIGH", status: "PENDING", slaLabel: "3h 15m", assignee: "Cisco TAC #92811", contextLabel: "Pending (vendor)" },
  { id: "q4", ticketNumber: "INC-0043", title: "Unable to access corporate email via desktop Outlook", priority: "MEDIUM", status: "ASSIGNED", slaLabel: "8h 15m", assignee: "Marcus Reed", contextLabel: "Queued" },
];

export const mobileThread: ThreadMessage[] = [
  { id: "t0", kind: "system", text: "Incident created by you via Mobile Portal · 12:20 UTC" },
  { id: "t1", kind: "mine", text: "Hi IT team, I restarted my machine twice after the OS update but Outlook still crashes at the splash screen. Attached the crash log.", time: "12:22 UTC", deliveryLabel: "Delivered" },
  { id: "t2", kind: "agent", author: "Marcus Reed", time: "12:28 UTC", text: "Thanks for the log file, that helped pinpoint the issue. It looks like a corrupted keychain certificate.", callout: { title: "Recommended resolution", body: "Launch Outlook while holding Option to open the Database Utility, or temporarily launch via Terminal with --safe-mode." } },
];

export const agentLog: AgentLogEntry[] = [
  { id: "l1", title: "SYSLOG_TRAP_LINKDOWN", tone: "critical", time: "14:18:02", body: "%LINK-3-UPDOWN: Interface TenGigabitEthernet1/1/1, changed state to down" },
  { id: "l2", title: "SNMP Poller Daemon", time: "14:19:15", body: "142 dependent edge nodes stopped reporting ICMP echo. Subnet 10.24.16.0/20 flagged unreachable." },
  { id: "l3", title: "Marcus Vance", actorRole: "Tier 1 Lead", time: "14:22:40", body: "Building B facilities confirmed no localized power outage. Dispatched field tech with console rollover cable." },
];

export const mobileDomains: DomainOption[] = [
  { value: "mail", label: "Mail Services", hint: "Exchange, M365", icon: Mail01Icon },
  { value: "hw", label: "Hardware", hint: "Laptops, peripherals", icon: ComputerIcon },
  { value: "net", label: "Network / VPN", hint: "GlobalProtect, LAN", icon: Wifi01Icon },
  { value: "apps", label: "Corporate Apps", hint: "Jira, ERP, Salesforce", icon: CommandLineIcon },
];

import {
  Alert02Icon,
  ArrowUp01Icon,
  DashboardSquare01Icon,
  Folder01Icon,
  Mail01Icon,
  Ticket01Icon,
  Timer02Icon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons";
import type { SelectOption } from "@/components/ui/select";
import type { ActivityItem } from "@/components/features/dashboard/activity-stream";
import type { QueueSegment } from "@/components/features/dashboard/queue-segments";
import type { AssignableAgent } from "@/components/features/incident/assign-incident-dialog";
import type { IncidentDetailData, TimelineEvent } from "@/components/features/incident/incident-detail";
import type { IncidentRowData } from "@/components/features/incident/types";
import type { UserRowData } from "@/components/features/user/user-table";
import type { SidebarNavSection } from "@/components/layout/sidebar";

/** Mock data for the design-system showcase only. Not an API contract. */

export const incidents: IncidentRowData[] = [
  {
    id: "1",
    ticketNumber: "INC-0046",
    title: "Core auth service flapping (Okta SSO authentication failures across regions)",
    category: "IAM",
    status: "NEW",
    priority: "CRITICAL",
    requester: { name: "David Kim", subtitle: "SecOps Infra" },
    assignee: null,
  },
  {
    id: "2",
    ticketNumber: "INC-0042",
    title: "Core switch stack offline in Building B - MDF room uplink lost",
    category: "Network",
    status: "IN_PROGRESS",
    priority: "CRITICAL",
    requester: { name: "DevOps Telemetry", subtitle: "SNMP Poller" },
    assignee: { name: "Marcus Reed (L1)" },
  },
  {
    id: "3",
    ticketNumber: "INC-0044",
    title: "VPN gateway tunnel dropping connections intermittently during large transfers",
    category: "VPN",
    status: "PENDING",
    priority: "HIGH",
    requester: { name: "Jason Vance", subtitle: "Engineering" },
    assignee: { name: "Marcus Reed (L1)" },
  },
  {
    id: "4",
    ticketNumber: "INC-0043",
    title: "Unable to access corporate email via desktop Outlook client",
    category: "Mail",
    status: "ASSIGNED",
    priority: "MEDIUM",
    requester: { name: "Elena Rostova", subtitle: "FinOps" },
    assignee: { name: "Sarah Chen (L2)" },
  },
  {
    id: "5",
    ticketNumber: "INC-0031",
    title: "Request for dual external monitor USB-C dock adapter at Desk 4B",
    category: "Hardware",
    status: "RESOLVED",
    priority: "LOW",
    requester: { name: "Jason Vance", subtitle: "Engineering" },
    assignee: { name: "Sarah Chen (L2)" },
  },
  {
    id: "6",
    ticketNumber: "INC-0029",
    title: "Corporate physical badge printer ribbon replacement 3rd Floor",
    category: "Hardware",
    status: "CLOSED",
    priority: "LOW",
    requester: { name: "Reception Desk", subtitle: "Facilities IT" },
    assignee: null,
  },
];

export const categories: SelectOption[] = [
  { value: "network", label: "Network Infrastructure" },
  { value: "iam", label: "Identity & Access" },
  { value: "hardware", label: "Hardware" },
  { value: "mail", label: "Mail & Collaboration" },
];

export const assigneeOptions: SelectOption[] = [
  { value: "marcus", label: "Marcus Reed (L1)" },
  { value: "sarah", label: "Sarah Chen (L2)" },
];

export const agents: AssignableAgent[] = [
  { id: "marcus", name: "Marcus Reed", role: "L1 Senior Triage", openTickets: 7, online: true },
  { id: "sarah", name: "Sarah Chen", role: "L2 Network Escalation", openTickets: 4, online: true },
  { id: "priya", name: "Priya Nair", role: "L1 Agent", openTickets: 11, online: false },
];

export const incidentDetail: IncidentDetailData = {
  ticketNumber: "INC-0042",
  title: "Core switch stack offline in Building B - MDF",
  status: "IN_PROGRESS",
  priority: "CRITICAL",
  category: "Network Infrastructure",
  loggedAt: "10:14 UTC (19m elapsed)",
  slaText: "SLA breach 00:27:14",
  assignee: { name: "Marcus Reed", role: "L1 Senior Triage & Incident Lead", group: "Global NOC Tier 1" },
  requester: {
    name: "Jason Vance",
    role: "Principal Network Architect",
    email: "j.vance@enterprise.internal",
    location: "Bld B, 2nd Fl, MDF Server Rm",
  },
};

export const timeline: TimelineEvent[] = [
  {
    id: "e1",
    kind: "note",
    actor: "Marcus Reed",
    tag: "Internal note",
    body: "Bypassed uplink switch port ge-0/0/24. Ping latency normalized to 1.2ms. Monitoring spanning tree convergence.",
    time: "10:32 UTC",
  },
  {
    id: "e2",
    kind: "system",
    actor: "System",
    body: "State transitioned from ASSIGNED to IN_PROGRESS by Marcus Reed.",
    time: "10:20 UTC",
  },
  {
    id: "e3",
    kind: "note",
    actor: "Sarah Chen",
    tag: "Advisory note",
    body: "Checked firmware v14.2R1 against vendor CVE database. Likely physical transceiver loopback.",
    time: "10:18 UTC",
  },
  {
    id: "e4",
    kind: "system",
    actor: "System",
    body: "Ticket INC-0042 logged via Automated Network Telemetry Webhook.",
    time: "10:14 UTC",
  },
];

export const activity: ActivityItem[] = [
  { id: "a1", age: "12m", ticketNumber: "INC-0043", actor: "Elena Rostova", message: "Uploaded diagnostic dump outlook_crash_dump.log (1.4 MB)." },
  { id: "a2", age: "22m", ticketNumber: "INC-0038", actor: "Telemetry Agent", message: "PING heartbeat recovered on node us-east-edge-03." },
  { id: "a3", age: "41m", ticketNumber: "INC-0041", actor: "Sarah Chen", message: "Tier-2 escalation accepted: investigating edge routing tables." },
  { id: "a4", age: "1h", ticketNumber: "INC-0040", actor: "IT SecBot", message: "Resolution committed: automated credential rotation completed." },
];

export const segments: QueueSegment[] = [
  { id: "s1", label: "Unassigned pool", count: 8, tone: "amber" },
  { id: "s2", label: "Pending vendor / requester", count: 11, tone: "neutral" },
  { id: "s3", label: "Awaiting L2 escalation", count: 5, tone: "accent" },
  { id: "s4", label: "Stale (>24h without update)", count: 3, tone: "critical" },
];

export const users: UserRowData[] = [
  { id: "u1", name: "Marcus Reed", email: "m.reed@enterprise.internal", role: "AGENT_L1", department: "Global NOC", state: "ACTIVE", lastActive: "2m ago" },
  { id: "u2", name: "Sarah Chen", email: "s.chen@enterprise.internal", role: "AGENT_L2", department: "Network Engineering", state: "ACTIVE", lastActive: "14m ago" },
  { id: "u3", name: "Elena Rostova", email: "e.rostova@enterprise.internal", role: "REQUESTER", department: "FinOps", state: "ACTIVE", lastActive: "1h ago" },
  { id: "u4", name: "Alex Mercer", email: "a.mercer@enterprise.internal", role: "ADMIN", department: "IT Operations", state: "SUSPENDED", lastActive: "12d ago" },
];

export const roleOptions: SelectOption[] = [
  { value: "REQUESTER", label: "Requester" },
  { value: "AGENT_L1", label: "L1 Agent" },
  { value: "AGENT_L2", label: "L2 Escalation" },
  { value: "ADMIN", label: "Admin" },
];

export const escalationReasons: SelectOption[] = [
  { value: "hw", label: "Hardware failure - unresponsive switch" },
  { value: "sec", label: "Suspected security incident" },
  { value: "vendor", label: "Vendor engagement required" },
];

export const navSections: SidebarNavSection[] = [
  {
    id: "ops",
    label: "Operations",
    items: [
      { id: "overview", label: "Overview / Triage", icon: DashboardSquare01Icon },
      { id: "queue", label: "Incident Queue", icon: Ticket01Icon, count: 24 },
      { id: "escalated", label: "Escalated (L2)", icon: ArrowUp01Icon, count: 5, countTone: "accent" },
    ],
  },
  {
    id: "requester",
    label: "Requester portal",
    items: [
      { id: "mine", label: "My Incidents", icon: Mail01Icon },
      { id: "report", label: "Report Issue", icon: Alert02Icon },
    ],
  },
  {
    id: "admin",
    label: "Administration",
    items: [
      { id: "users", label: "Users", icon: UserMultiple02Icon },
      { id: "categories", label: "Categories", icon: Folder01Icon },
      { id: "sla", label: "SLA Policies", icon: Timer02Icon },
    ],
  },
];

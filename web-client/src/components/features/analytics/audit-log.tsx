"use client";

import { useMemo, useState } from "react";
import { Alert02Icon, CheckmarkCircle02Icon, Search01Icon, Timer02Icon } from "@hugeicons/core-free-icons";
import { IncidentPriorityBadge } from "@/components/features/incident/incident-status-badge";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import { Select } from "@/components/ui/select";
import { Table, TBody, Td, Th, THead, Tr } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  AUDIT_PAGE_SIZE,
  AUDIT_ROWS,
  AUDIT_TOTAL,
  type AuditRow,
  type DomainKey,
  type SlaState,
} from "./analytics-data";

const fmt = new Intl.NumberFormat("en-US");

const PRIORITY_OPTIONS = [
  { value: "", label: "All Priorities" },
  { value: "CRITICAL", label: "P1 - Critical" },
  { value: "HIGH", label: "P2 - High" },
  { value: "MEDIUM", label: "P3 - Medium" },
  { value: "LOW", label: "P4 - Low" },
];

const DOMAIN_OPTIONS: { value: "" | DomainKey; label: string }[] = [
  { value: "", label: "All Domains" },
  { value: "network", label: "Network" },
  { value: "identity", label: "Identity / IAM" },
  { value: "apps", label: "Corporate Apps" },
  { value: "cloud", label: "Cloud Infrastructure" },
  { value: "hardware", label: "Hardware" },
  { value: "database", label: "Database / ERP" },
];

const SLA_OPTIONS: { value: "" | SlaState; label: string }[] = [
  { value: "", label: "All SLA Status" },
  { value: "compliant", label: "Compliant" },
  { value: "breached", label: "Breached" },
  { value: "at-risk", label: "At Risk" },
];

const SLA_VIEW: Record<SlaState, { icon: typeof Alert02Icon; cls: string }> = {
  compliant: { icon: CheckmarkCircle02Icon, cls: "text-accent" },
  breached: { icon: Alert02Icon, cls: "text-destructive" },
  "at-risk": { icon: Timer02Icon, cls: "text-warning" },
};

function matches(row: AuditRow, q: string, priority: string, domain: string, sla: string) {
  if (priority && row.priority !== priority) return false;
  if (domain && row.domain !== domain) return false;
  if (sla && row.sla !== sla) return false;
  if (q) {
    const hay = `${row.ticketNumber} ${row.title} ${row.agent}`.toLowerCase();
    if (!hay.includes(q.toLowerCase())) return false;
  }
  return true;
}

/**
 * Closed-dispatch audit table with client-side filtering.
 * Only the first page of rows exists as mock data; the total comes from
 * `AUDIT_TOTAL` until a reporting endpoint is wired in.
 */
export function AuditLog() {
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("");
  const [domain, setDomain] = useState("");
  const [sla, setSla] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => AUDIT_ROWS.filter((r) => matches(r, query, priority, domain, sla)),
    [query, priority, domain, sla],
  );

  const isFiltered = Boolean(query || priority || domain || sla);
  const total = isFiltered ? filtered.length : AUDIT_TOTAL;
  const pageCount = Math.max(1, Math.ceil(total / AUDIT_PAGE_SIZE));
  const rows = page === 1 ? filtered : [];
  const from = total === 0 ? 0 : (page - 1) * AUDIT_PAGE_SIZE + 1;
  const to = Math.min(total, (page - 1) * AUDIT_PAGE_SIZE + (page === 1 ? rows.length : AUDIT_PAGE_SIZE));

  /** Any filter change returns to page 1. */
  const onFilter = (set: (v: string) => void) => (v: string) => {
    set(v);
    setPage(1);
  };

  return (
    <Card flush aria-labelledby="audit-log-title">
      <div className="flex flex-col justify-between gap-3 border-b border-border p-4 md:flex-row md:items-center">
        <div className="flex items-center gap-2">
          <h2 id="audit-log-title" className="text-headline-sm">
            Incident Audit Log &amp; Closed Dispatches
          </h2>
          <Badge tone="neutral" mono className="normal-case">
            {fmt.format(total)} records
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="w-64 max-w-full">
            <Input
              type="search"
              aria-label="Filter audit log"
              placeholder="Filter by INC#, title, agent..."
              leadingIcon={Search01Icon}
              value={query}
              onChange={(e) => onFilter(setQuery)(e.target.value)}
              className="h-7 text-body-sm"
            />
          </div>
          <Select
            aria-label="Priority"
            options={PRIORITY_OPTIONS}
            value={priority}
            onChange={(e) => onFilter(setPriority)(e.target.value)}
            className="h-7 w-auto text-body-sm"
          />
          <Select
            aria-label="Domain"
            options={DOMAIN_OPTIONS}
            value={domain}
            onChange={(e) => onFilter(setDomain)(e.target.value)}
            className="h-7 w-auto text-body-sm"
          />
          <Select
            aria-label="SLA status"
            options={SLA_OPTIONS}
            value={sla}
            onChange={(e) => onFilter(setSla)(e.target.value)}
            className="h-7 w-auto text-body-sm"
          />
        </div>
      </div>

      <Table>
        <THead>
          <tr className="border-b border-border">
            <Th>Incident Key</Th>
            <Th>Summary &amp; Root Description</Th>
            <Th>Category Domain</Th>
            <Th>Priority</Th>
            <Th>Assigned Agent</Th>
            <Th className="text-right">Resolve Duration</Th>
            <Th>SLA Status</Th>
            <Th className="text-right">MTTR Delta</Th>
          </tr>
        </THead>
        <TBody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={8} className="px-3 py-10 text-center text-body-md text-muted-foreground">
                {page === 1
                  ? "No incidents match the current filters."
                  : "Only the first page is available until the reporting API is connected."}
              </td>
            </tr>
          ) : (
            rows.map((r) => {
              const breached = r.sla === "breached";
              const sv = SLA_VIEW[r.sla];
              return (
                <Tr key={r.id} className={cn("h-[38px]", breached && "bg-priority-critical-bg/40")}>
                  <Td mono className={cn("font-medium", breached ? "text-destructive" : "text-accent")}>
                    {r.ticketNumber}
                  </Td>
                  <Td className="max-w-xs truncate font-medium" title={r.title}>
                    {r.title}
                  </Td>
                  <Td className="text-muted-foreground">{r.category}</Td>
                  <Td>
                    <IncidentPriorityBadge priority={r.priority} display="tier" />
                  </Td>
                  <Td>{r.agent}</Td>
                  <Td mono className={cn("text-right", breached && "font-semibold text-destructive")}>
                    {r.duration}
                  </Td>
                  <Td>
                    <span className={cn("inline-flex items-center gap-1 text-label-sm font-medium", sv.cls)}>
                      <Icon icon={sv.icon} size={14} />
                      {r.slaText}
                    </span>
                  </Td>
                  <Td
                    mono
                    className={cn("text-right font-medium", breached ? "text-destructive" : "text-accent")}
                  >
                    {r.delta}
                  </Td>
                </Tr>
              );
            })
          )}
        </TBody>
      </Table>

      <Pagination
        page={page}
        pageCount={pageCount}
        onPageChange={setPage}
        summary={
          <>
            Showing <span className="mono-data font-medium text-foreground">{from}</span> to{" "}
            <span className="mono-data font-medium text-foreground">{to}</span> of{" "}
            <span className="mono-data font-medium text-foreground">{fmt.format(total)}</span> records
          </>
        }
      />
    </Card>
  );
}

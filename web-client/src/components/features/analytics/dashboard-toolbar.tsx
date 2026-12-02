"use client";

import { Calendar03Icon, Download01Icon, SentIcon, ServerStack01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import { AUDIT_ROWS } from "./analytics-data";

const csvCell = (v: string) => `"${v.replace(/"/g, '""')}"`;

function exportAuditCsv() {
  const header = ["Incident", "Summary", "Category", "Priority", "Agent", "Duration", "SLA", "MTTR delta"];
  const lines = AUDIT_ROWS.map((r) =>
    [r.ticketNumber, r.title, r.category, r.priority, r.agent, r.duration, r.slaText, r.delta]
      .map(csvCell)
      .join(","),
  );
  const blob = new Blob([[header.map(csvCell).join(","), ...lines].join("\r\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "helpdeskx-incident-audit.csv";
  a.click();
  URL.revokeObjectURL(url);
}

/** Live-sync indicator, range/scope selectors and report actions. */
export function DashboardToolbar() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="flex items-center gap-2 rounded-md bg-muted px-2 py-1 text-label-sm">
        <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
        <span className="mono-data">Sync: Live (60s)</span>
        <span className="text-muted-foreground">• Refreshed 2m ago</span>
      </p>

      <div className="relative">
        <Icon
          icon={Calendar03Icon}
          size={14}
          className="pointer-events-none absolute left-2.5 top-1/2 z-10 -translate-y-1/2 text-muted-foreground"
        />
        <Select
          aria-label="Date range"
          defaultValue="30d"
          options={[{ value: "30d", label: "Apr 15 - May 14, 2025 (30d)" }]}
          className="pl-8"
        />
      </div>
      <div className="relative">
        <Icon
          icon={ServerStack01Icon}
          size={14}
          className="pointer-events-none absolute left-2.5 top-1/2 z-10 -translate-y-1/2 text-muted-foreground"
        />
        <Select
          aria-label="Infrastructure scope"
          defaultValue="all"
          options={[{ value: "all", label: "All Infrastructure" }]}
          className="pl-8"
        />
      </div>

      <Button variant="secondary" leadingIcon={Download01Icon} onClick={exportAuditCsv}>
        Export (CSV)
      </Button>
      <Button
        variant="accent"
        leadingIcon={SentIcon}
        disabled
        title="Scheduled digests are not available yet"
      >
        Schedule Digest
      </Button>
    </div>
  );
}

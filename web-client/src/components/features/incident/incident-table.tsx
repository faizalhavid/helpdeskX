import { Add01Icon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { Avatar } from "@/components/ui/avatar";
import { Pagination, type PaginationProps } from "@/components/ui/pagination";
import { IncidentPriorityBadge, IncidentStatusBadge } from "./incident-status-badge";
import type { IncidentRowData, ViewStatus } from "./types";

export interface IncidentTableProps {
  incidents: IncidentRowData[];
  /** `default` (populated) | `loading` | `empty` | `error`. */
  status?: ViewStatus;
  onRowClick?: (incident: IncidentRowData) => void;
  /** Shown on unassigned rows; omit to render a plain “Unassigned” label. */
  onClaim?: (incident: IncidentRowData) => void;
  onRetry?: () => void;
  onClearFilters?: () => void;
  /** `no-results` when filters returned nothing; `empty` when the queue is clear. */
  emptyKind?: "empty" | "no-results";
  pagination?: Pick<PaginationProps, "page" | "pageCount" | "onPageChange" | "summary">;
  className?: string;
}

/** Incident queue table. Presentational: rows + status in, events out. */
export function IncidentTable({
  incidents,
  status = "default",
  onRowClick,
  onClaim,
  onRetry,
  onClearFilters,
  emptyKind = "no-results",
  pagination,
  className,
}: IncidentTableProps) {
  const columns: DataTableColumn<IncidentRowData>[] = [
    {
      key: "id",
      header: "Incident ID",
      cell: (r) => <span className="mono-data font-medium">{r.ticketNumber}</span>,
      className: "w-28",
    },
    {
      key: "priority",
      header: "Priority",
      cell: (r) => <IncidentPriorityBadge priority={r.priority} />,
      className: "w-28",
    },
    {
      key: "status",
      header: "Status",
      cell: (r) => <IncidentStatusBadge status={r.status} />,
      className: "w-32",
    },
    {
      key: "subject",
      header: "Subject & context",
      cell: (r) => (
        <div className="flex min-w-0 items-center gap-2">
          <Badge mono className="shrink-0 normal-case">
            {r.category}
          </Badge>
          <span className="truncate">{r.title}</span>
        </div>
      ),
      className: "max-w-0 w-full min-w-64",
    },
    {
      key: "requester",
      header: "Requester",
      cell: (r) => (
        <div className="leading-tight">
          <p className="text-body-md">{r.requester.name}</p>
          {r.requester.subtitle && (
            <p className="text-body-sm text-muted-foreground">{r.requester.subtitle}</p>
          )}
        </div>
      ),
      headerClassName: "hidden lg:table-cell",
      className: "hidden whitespace-nowrap lg:table-cell",
    },
    {
      key: "assignee",
      header: "Assignee",
      cell: (r) =>
        r.assignee ? (
          <span className="flex items-center gap-2 whitespace-nowrap">
            <Avatar name={r.assignee.name} size="sm" tone="soft" />
            {r.assignee.name}
          </span>
        ) : onClaim ? (
          <Button
            size="compact"
            variant="secondary"
            leadingIcon={Add01Icon}
            onClick={(e) => {
              e.stopPropagation();
              onClaim(r);
            }}
          >
            Claim
          </Button>
        ) : (
          <span className="text-muted-foreground">Unassigned</span>
        ),
    },
  ];

  return (
    <Card flush className={className}>
      <DataTable
        caption="Incident queue"
        columns={columns}
        rows={incidents}
        getRowKey={(r) => r.id}
        status={status}
        rowEmphasis={(r) => (r.priority === "CRITICAL" ? "critical" : "none")}
        onRowClick={onRowClick}
        onRetry={onRetry}
        emptyKind={emptyKind}
        emptyTitle={emptyKind === "empty" ? "No active incidents in your queue" : "No incidents match these filters"}
        emptyDescription={
          emptyKind === "empty"
            ? "All queues are clear and SLAs are compliant. New incidents appear here in real time."
            : "Adjust the filters or clear the search to see more results."
        }
        errorTitle="Couldn’t load the incident queue"
        emptyAction={
          onClearFilters && (
            <Button variant="secondary" size="compact" onClick={onClearFilters}>
              Clear filters
            </Button>
          )
        }
      />
      {pagination && status === "default" && <Pagination {...pagination} />}
    </Card>
  );
}

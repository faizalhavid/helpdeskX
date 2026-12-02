"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { Icon, type IconProps } from "@/components/ui/icon";
import type { ViewStatus } from "@/components/ui/view-status";
import { cn } from "@/lib/utils";

export interface CategoryRowData {
  id: string;
  /** Taxonomy code, e.g. `NET-CORE`. */
  code: string;
  name: string;
  description: string;
  activeTickets: number;
  active: boolean;
  /** Optional leading icon (hugeicons data). */
  icon?: IconProps["icon"];
}

export interface CategoryTableProps {
  categories: CategoryRowData[];
  status?: ViewStatus;
  emptyKind?: "empty" | "no-results";
  selectedId?: string;
  onSelect?: (category: CategoryRowData) => void;
  onRetry?: () => void;
  emptyAction?: React.ReactNode;
  /** Footer summary, e.g. “Showing 6 of 6 categories · Taxonomy depth: 2 tiers”. */
  summary?: React.ReactNode;
}

/** `CategoryBadge`: code chip + name, reused anywhere a category is referenced. */
export function CategoryBadge({ code, name, icon }: { code: string; name?: string; icon?: IconProps["icon"] }) {
  return (
    <span className="inline-flex items-center gap-2">
      {icon && <Icon icon={icon} size={14} className="text-accent" />}
      <Badge mono className="normal-case">{code}</Badge>
      {name && <span className="text-body-md font-medium">{name}</span>}
    </span>
  );
}

export function CategoryTable({
  categories,
  status = "default",
  emptyKind = "empty",
  selectedId,
  onSelect,
  onRetry,
  emptyAction,
  summary,
}: CategoryTableProps) {
  const columns: DataTableColumn<CategoryRowData>[] = [
    {
      key: "name",
      header: "Category code & name",
      cell: (c) => <CategoryBadge code={c.code} name={c.name} icon={c.icon} />,
    },
    {
      key: "desc",
      header: "Description & scope",
      cell: (c) => <span className="line-clamp-1 text-muted-foreground">{c.description}</span>,
      headerClassName: "hidden md:table-cell",
      className: "hidden max-w-0 w-full md:table-cell",
    },
    {
      key: "tickets",
      header: "Active tickets",
      cell: (c) => (
        <Badge tone={c.active ? "accent" : "closed"} mono>
          {c.activeTickets} {c.active ? "Active" : "Inactive"}
        </Badge>
      ),
      className: "whitespace-nowrap",
    },
  ];

  return (
    <Card flush>
      <DataTable
        caption="Incident categories"
        columns={columns}
        rows={categories}
        getRowKey={(c) => c.id}
        status={status}
        emptyKind={emptyKind}
        emptyTitle={emptyKind === "empty" ? "No categories defined" : "No categories match"}
        emptyDescription={
          emptyKind === "empty"
            ? "Create a taxonomy node to start routing incidents."
            : "Clear the filters to see all categories."
        }
        emptyAction={emptyAction}
        errorTitle="Couldn’t load categories"
        onRowClick={onSelect}
        onRetry={onRetry}
        rowClassName={(c) => cn(c.id === selectedId && "bg-accent-soft")}
      />
      {summary && status === "default" && (
        <p className="mono-data border-t border-border bg-muted/50 px-3 py-2 text-muted-foreground">{summary}</p>
      )}
    </Card>
  );
}

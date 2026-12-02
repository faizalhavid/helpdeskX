"use client";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { Pagination, type PaginationProps } from "@/components/ui/pagination";
import type { ViewStatus } from "@/components/ui/view-status";
import { ROLE_META, STATE_TONE, type UserRowData } from "./types";

export type { UserRole, UserRowData, UserActiveState } from "./types";

export interface UserTableProps {
  users: UserRowData[];
  status?: ViewStatus;
  /** `no-results` swaps the empty copy for a filtered-search variant. */
  emptyKind?: "empty" | "no-results";
  onRowClick?: (user: UserRowData) => void;
  onRetry?: () => void;
  emptyAction?: React.ReactNode;
  /** Row checkboxes + select-all (bulk actions live in the caller). */
  selectable?: boolean;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /** Per-row trailing actions (e.g. an `IconButton`). */
  renderActions?: (user: UserRowData) => React.ReactNode;
  pagination?: Pick<PaginationProps, "page" | "pageCount" | "onPageChange" | "summary">;
}

/** Admin user directory table. Presentational: rows, status and events only. */
export function UserTable({
  users,
  status = "default",
  emptyKind = "empty",
  onRowClick,
  onRetry,
  emptyAction,
  selectable,
  selectedIds = [],
  onSelectionChange,
  renderActions,
  pagination,
}: UserTableProps) {
  const allSelected = users.length > 0 && users.every((u) => selectedIds.includes(u.id));
  const toggle = (id: string, on: boolean) =>
    onSelectionChange?.(on ? [...selectedIds, id] : selectedIds.filter((x) => x !== id));

  const columns: DataTableColumn<UserRowData>[] = [
    ...(selectable
      ? [
          {
            key: "select",
            header: (
              <Checkbox
                aria-label="Select all users"
                checked={allSelected}
                onChange={(e) => onSelectionChange?.(e.target.checked ? users.map((u) => u.id) : [])}
              />
            ),
            cell: (u: UserRowData) => (
              <span onClick={(e) => e.stopPropagation()}>
                <Checkbox
                  aria-label={`Select ${u.name}`}
                  checked={selectedIds.includes(u.id)}
                  onChange={(e) => toggle(u.id, e.target.checked)}
                />
              </span>
            ),
            className: "w-10",
            headerClassName: "w-10",
          } satisfies DataTableColumn<UserRowData>,
        ]
      : []),
    {
      key: "user",
      header: "User",
      cell: (u) => (
        <div className="flex min-w-0 items-center gap-2.5">
          <Avatar name={u.name} size="sm" tone={u.state === "ACTIVE" ? "solid" : "soft"} />
          <span className="truncate text-body-md font-medium">{u.name}</span>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email address",
      cell: (u) => <span className="mono-data text-muted-foreground">{u.email}</span>,
      headerClassName: "hidden lg:table-cell",
      className: "hidden lg:table-cell",
    },
    {
      key: "role",
      header: "Role",
      cell: (u) => <Badge tone={ROLE_META[u.role].tone}>{ROLE_META[u.role].label}</Badge>,
    },
    {
      key: "dept",
      header: "Department",
      cell: (u) => u.department,
      headerClassName: "hidden md:table-cell",
      className: "hidden md:table-cell",
    },
    {
      key: "state",
      header: "Status",
      cell: (u) => (
        <Badge tone={STATE_TONE[u.state]} dot>
          {u.state}
        </Badge>
      ),
    },
    {
      key: "last",
      header: "Last active",
      cell: (u) => <span className="mono-data text-muted-foreground">{u.lastActive ?? "—"}</span>,
      headerClassName: "hidden xl:table-cell",
      className: "hidden xl:table-cell",
    },
    ...(renderActions
      ? [
          {
            key: "actions",
            header: <span className="sr-only">Actions</span>,
            cell: (u: UserRowData) => <span onClick={(e) => e.stopPropagation()}>{renderActions(u)}</span>,
            className: "w-12 text-right",
          } satisfies DataTableColumn<UserRowData>,
        ]
      : []),
  ];

  return (
    <Card flush>
      <DataTable
        caption="Users"
        columns={columns}
        rows={users}
        getRowKey={(u) => u.id}
        status={status}
        onRowClick={onRowClick}
        onRetry={onRetry}
        emptyKind={emptyKind}
        emptyTitle={emptyKind === "no-results" ? "No users match these filters" : "No users yet"}
        emptyDescription={
          emptyKind === "no-results"
            ? "Clear the search or loosen the role/status filters."
            : "Create a user to provision the first account."
        }
        emptyAction={emptyAction}
        errorTitle="Couldn’t load users"
      />
      {pagination && status === "default" && <Pagination {...pagination} />}
    </Card>
  );
}

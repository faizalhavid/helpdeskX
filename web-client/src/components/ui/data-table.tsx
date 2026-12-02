import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Skeleton } from "./skeleton";
import { StatePanel } from "./state-panel";
import type { ViewStatus } from "./view-status";
import { Table, TBody, Td, Th, THead, Tr } from "./table";

export interface DataTableColumn<T> {
  key: string;
  header: React.ReactNode;
  /** Cell renderer. */
  cell: (row: T) => React.ReactNode;
  className?: string;
  headerClassName?: string;
}

export type DataTableStatus = ViewStatus;

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  /** Stable key per row. */
  getRowKey: (row: T) => string;
  /** Which UI state to render. Defaults to `default` (populated). */
  status?: DataTableStatus;
  /** Skeleton rows shown while `loading`. */
  skeletonRows?: number;
  /** `no-results` = a search/filter returned nothing; `empty` = nothing exists yet. */
  emptyKind?: "empty" | "no-results";
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  errorTitle?: string;
  errorDescription?: string;
  /** Shows a Retry button in the error state. */
  onRetry?: () => void;
  /** Mark a row as visually urgent. */
  rowEmphasis?: (row: T) => "none" | "critical";
  onRowClick?: (row: T) => void;
  /** Extra classes per row (e.g. highlight the selected one). */
  rowClassName?: (row: T) => string | undefined;
  className?: string;
  /** Accessible table name. */
  caption?: string;
}

/**
 * Presentational generic table. It owns **no data fetching**: callers pass
 * `rows` and a `status`, so TanStack Query states map 1:1 onto props.
 */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  status = "default",
  skeletonRows = 5,
  emptyKind = "no-results",
  emptyTitle = "No incidents match these filters",
  emptyDescription = "Adjust the filters or clear the search to see more results.",
  emptyAction,
  errorTitle = "Couldn’t load data",
  errorDescription = "The request failed. Check your connection and try again.",
  onRetry,
  rowEmphasis,
  onRowClick,
  rowClassName,
  className,
  caption,
}: DataTableProps<T>) {
  const head = (
    <THead>
      <tr>
        {columns.map((c) => (
          <Th key={c.key} className={c.headerClassName}>
            {c.header}
          </Th>
        ))}
      </tr>
    </THead>
  );

  if (status === "empty" || status === "error") {
    return (
      <div className={className}>
        <Table aria-label={caption}>{head}</Table>
        <div className="p-4">
          {status === "empty" ? (
            <StatePanel
              kind={emptyKind}
              title={emptyTitle}
              description={emptyDescription}
              actions={emptyAction}
            />
          ) : (
            <StatePanel
              kind="error"
              title={errorTitle}
              description={errorDescription}
              actions={
                onRetry && (
                  <Button variant="secondary" size="compact" onClick={onRetry}>
                    Retry
                  </Button>
                )
              }
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <Table aria-label={caption} aria-busy={status === "loading"} className={className}>
      {head}
      <TBody>
        {status === "loading"
          ? Array.from({ length: skeletonRows }, (_, i) => (
              <Tr key={i} className="hover:bg-transparent">
                {columns.map((c) => (
                  <Td key={c.key}>
                    <Skeleton className="h-4 w-full max-w-40" />
                  </Td>
                ))}
              </Tr>
            ))
          : rows.map((row) => (
              <Tr
                key={getRowKey(row)}
                emphasis={rowEmphasis?.(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(onRowClick && "cursor-pointer", rowClassName?.(row))}
              >
                {columns.map((c) => (
                  <Td key={c.key} className={c.className}>
                    {c.cell(row)}
                  </Td>
                ))}
              </Tr>
            ))}
      </TBody>
    </Table>
  );
}

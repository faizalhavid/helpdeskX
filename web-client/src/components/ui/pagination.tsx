import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Button } from "./button";

export interface PaginationProps {
  /** 1-based current page. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Left summary, e.g. “Showing 1–8 of 148 users”. */
  summary?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

function pageItems(page: number, count: number): (number | "gap")[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const items: (number | "gap")[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(count - 1, page + 1);
  if (start > 2) items.push("gap");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < count - 1) items.push("gap");
  items.push(count);
  return items;
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  summary,
  disabled,
  className,
}: PaginationProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-t border-border bg-muted/50 px-3 py-2",
        className,
      )}
    >
      <p className="text-body-sm text-muted-foreground">{summary}</p>
      <nav aria-label="Pagination" className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="compact"
          leadingIcon={ArrowLeft01Icon}
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Prev
        </Button>
        {pageItems(page, pageCount).map((it, i) =>
          it === "gap" ? (
            <span key={`gap-${i}`} aria-hidden className="px-1 text-muted-foreground">
              …
            </span>
          ) : (
            <Button
              key={it}
              size="compact"
              variant={it === page ? "primary" : "ghost"}
              aria-current={it === page ? "page" : undefined}
              aria-label={`Page ${it}`}
              disabled={disabled}
              className="mono-data min-w-7 px-2"
              onClick={() => onPageChange(it)}
            >
              {it}
            </Button>
          ),
        )}
        <Button
          variant="ghost"
          size="compact"
          trailingIcon={ArrowRight01Icon}
          disabled={disabled || page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </nav>
    </div>
  );
}

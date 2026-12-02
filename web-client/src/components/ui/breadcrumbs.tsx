import { cn } from "@/lib/utils";

export interface BreadcrumbsProps {
  /** Trail from root to current page; the last item is the current page. */
  items: string[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex items-center gap-1.5 text-body-md text-muted-foreground">
        {items.map((crumb, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${crumb}-${i}`} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden>/</span>}
              <span aria-current={last ? "page" : undefined} className={cn(last && "font-medium text-foreground")}>
                {crumb}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

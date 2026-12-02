import { cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export interface PageHeaderProps {
  title: React.ReactNode;
  /** Chips next to the title (count, schema version, state). */
  badges?: React.ReactNode;
  description?: React.ReactNode;
  /** Mono eyebrow above the title, e.g. `ITSM / IAM-04`. */
  eyebrow?: string;
  breadcrumbs?: string[];
  /** Right-aligned actions; wrap below the title on narrow screens. */
  actions?: React.ReactNode;
  className?: string;
}

/** Page title block shared by admin/list/detail screens. Responsive: actions wrap. */
export function PageHeader({ title, badges, description, eyebrow, breadcrumbs, actions, className }: PageHeaderProps) {
  return (
    <header className={cn("flex flex-wrap items-start justify-between gap-x-6 gap-y-3 py-4", className)}>
      <div className="min-w-0 flex-1">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-1" />}
        {eyebrow && <p className="mono-data text-label-sm uppercase text-accent">{eyebrow}</p>}
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-headline-xl">{title}</h1>
          {badges}
        </div>
        {description && <p className="mt-1 max-w-3xl text-body-md text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

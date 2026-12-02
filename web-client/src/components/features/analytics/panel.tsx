import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface PanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Right-aligned chip / control in the header. */
  meta?: React.ReactNode;
  /** Pinned bottom strip separated by a hairline. */
  footer?: React.ReactNode;
}

/** Analytics panel: titled header, free body, optional footer. Flat, hairline-bordered. */
export function Panel({ title, description, meta, footer, className, children, ...props }: PanelProps) {
  return (
    <Card className={cn("flex flex-col justify-between gap-4", className)} {...props}>
      <div className="flex flex-col gap-3">
        <header className="flex items-start justify-between gap-3 border-b border-border pb-2.5">
          <div className="min-w-0">
            <h2 className="text-headline-sm">{title}</h2>
            {description && (
              <p className="text-body-sm text-muted-foreground">{description}</p>
            )}
          </div>
          {meta && <div className="shrink-0">{meta}</div>}
        </header>
        {children}
      </div>
      {footer && (
        <footer className="border-t border-border pt-2.5 text-label-sm text-muted-foreground">
          {footer}
        </footer>
      )}
    </Card>
  );
}

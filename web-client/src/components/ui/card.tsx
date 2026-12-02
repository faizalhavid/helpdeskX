import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Remove inner padding (for tables / lists that go edge-to-edge). */
  flush?: boolean;
}

/**
 * Structural panel: white L1 surface, 1px hairline, 6px radius, **no shadow**.
 */
export function Card({ className, flush, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card text-card-foreground",
        !flush && "p-4",
        className,
      )}
      {...props}
    />
  );
}

export interface CardHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  /** Right-aligned meta (count, live indicator, link). */
  meta?: React.ReactNode;
  icon?: React.ReactNode;
}

export function CardHeader({ title, meta, icon, className, ...props }: CardHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 border-b border-border px-4 py-2.5",
        className,
      )}
      {...props}
    >
      <h3 className="flex items-center gap-2 text-headline-sm">
        {icon}
        {title}
      </h3>
      {meta && <div className="text-body-sm text-muted-foreground">{meta}</div>}
    </div>
  );
}

export function CardBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4", className)} {...props} />;
}

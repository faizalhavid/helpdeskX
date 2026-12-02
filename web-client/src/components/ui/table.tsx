import { cn } from "@/lib/utils";

/**
 * Basic table primitives. Rows are 36–40px, hairline dividers, subtle hover,
 * no shadows. Wrap in a `Card flush` for the panel frame.
 */
export function Table({
  className,
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="relative w-full overflow-x-auto">
      <table
        className={cn("w-full border-collapse text-left text-body-md", className)}
        {...props}
      />
    </div>
  );
}

export function THead({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cn("bg-muted", className)} {...props} />;
}

export function TBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn("[&>tr:last-child]:border-b-0", className)} {...props} />;
}

export interface TrProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /** Left edge marker for urgency (critical rows). */
  emphasis?: "none" | "critical";
  selected?: boolean;
}

export function Tr({ className, emphasis = "none", selected, ...props }: TrProps) {
  return (
    <tr
      aria-selected={selected}
      className={cn(
        "h-10 border-b border-border transition-colors hover:bg-row-hover",
        selected && "bg-accent-soft",
        emphasis === "critical" && "shadow-[inset_3px_0_0_var(--color-destructive)]",
        className,
      )}
      {...props}
    />
  );
}

export function Th({
  className,
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope="col"
      className={cn(
        "h-9 whitespace-nowrap px-3 text-label-sm font-medium uppercase text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function Td({
  className,
  mono,
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement> & { mono?: boolean }) {
  return (
    <td
      className={cn("px-3 py-1.5 align-middle", mono && "mono-data", className)}
      {...props}
    />
  );
}

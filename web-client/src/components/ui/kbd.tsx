import { cn } from "@/lib/utils";

/** Keyboard hint chip, e.g. `⌘K`. */
export function Kbd({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        "mono-data inline-flex h-5 items-center rounded-md border border-border bg-muted px-1.5 text-label-sm text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

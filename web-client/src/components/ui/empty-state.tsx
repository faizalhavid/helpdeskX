import { cn } from "@/lib/utils";
import { Icon, type IconProps } from "./icon";

export interface EmptyStateProps {
  /** Functional icon (never emoji). */
  icon?: IconProps["icon"];
  title: string;
  description?: string;
  /** Primary / secondary actions, typically `<Button>`s. */
  action?: React.ReactNode;
  /** `error` switches the tone to destructive and sets `role="alert"`. */
  tone?: "default" | "error";
  className?: string;
}

/** Used for empty lists/tables and for fetch errors with a retry action. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  tone = "default",
  className,
}: EmptyStateProps) {
  const isError = tone === "error";
  return (
    <div
      role={isError ? "alert" : undefined}
      className={cn(
        "flex flex-col items-center justify-center gap-2 px-6 py-10 text-center",
        className,
      )}
    >
      {icon && (
        <span
          className={cn(
            "mb-1 flex size-9 items-center justify-center rounded-md border",
            isError
              ? "border-priority-critical-border bg-priority-critical-bg text-destructive"
              : "border-border bg-muted text-muted-foreground",
          )}
        >
          <Icon icon={icon} size={16} />
        </span>
      )}
      <p className="text-headline-sm">{title}</p>
      {description && (
        <p className="max-w-sm text-body-md text-muted-foreground">{description}</p>
      )}
      {action && <div className="mt-2 flex items-center gap-2">{action}</div>}
    </div>
  );
}

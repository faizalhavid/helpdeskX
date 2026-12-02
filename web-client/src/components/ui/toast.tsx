import { Cancel01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

export interface ToastProps {
  title: string;
  /** Body line; may include mono tokens. */
  children?: React.ReactNode;
  /** e.g. “Just now”. */
  time?: string;
  /** Dark inverse surface (lifecycle transition) vs light surface. */
  variant?: "inverse" | "light";
  onDismiss?: () => void;
  className?: string;
}

/**
 * Presentational toast body. Positioning/queueing is the caller's concern
 * (e.g. a toast provider added at integration time).
 */
export function Toast({ title, children, time, variant = "inverse", onDismiss, className }: ToastProps) {
  const inverse = variant === "inverse";
  return (
    <div
      role="status"
      className={cn(
        "flex items-start gap-3 rounded-lg border p-3 shadow-overlay",
        inverse ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground",
        className,
      )}
    >
      <Icon icon={CheckmarkCircle02Icon} size={16} className={cn("mt-0.5", inverse ? "text-accent-soft" : "text-accent")} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-headline-sm">{title}</p>
          {time && <span className={cn("mono-data text-label-sm", inverse ? "text-primary-foreground/60" : "text-muted-foreground")}>{time}</span>}
        </div>
        {children && <div className={cn("mt-0.5 text-body-md", inverse ? "text-primary-foreground/80" : "text-muted-foreground")}>{children}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className="rounded-sm p-0.5 opacity-70 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <Icon icon={Cancel01Icon} size={14} />
        </button>
      )}
    </div>
  );
}

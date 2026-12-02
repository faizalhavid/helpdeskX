import {
  Alert02Icon,
  CheckmarkCircle02Icon,
  InboxIcon,
  LockIcon,
  SearchRemoveIcon,
  WifiDisconnected01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Icon, type IconProps } from "./icon";
import { Skeleton } from "./skeleton";

/**
 * Edge-case surfaces from the Stitch "UX States & Edge Cases Matrix".
 *  loading    → 01 hydration skeleton
 *  empty      → 02 empty queue (positive, “all clear”)
 *  no-results → 03 search/filter zero results
 *  error      → 05 gateway / 5xx failure
 *  forbidden  → 08 RBAC 403
 *  not-found  → 09 404 entity missing
 *  success    → 06 committed / created
 */
export type StatePanelKind =
  | "loading"
  | "empty"
  | "no-results"
  | "error"
  | "forbidden"
  | "not-found"
  | "success";

const presets: Record<
  Exclude<StatePanelKind, "loading">,
  { icon: IconProps["icon"]; tone: "neutral" | "success" | "danger" | "warning"; role?: "alert" | "status" }
> = {
  empty: { icon: CheckmarkCircle02Icon, tone: "success" },
  "no-results": { icon: SearchRemoveIcon, tone: "neutral" },
  error: { icon: WifiDisconnected01Icon, tone: "danger", role: "alert" },
  forbidden: { icon: LockIcon, tone: "danger", role: "alert" },
  "not-found": { icon: InboxIcon, tone: "neutral" },
  success: { icon: CheckmarkCircle02Icon, tone: "success", role: "status" },
};

const toneBox = {
  neutral: "border-border bg-card text-muted-foreground",
  success: "border-notice-success-border bg-notice-success-bg text-notice-success-fg",
  danger: "border-notice-danger-border bg-notice-danger-bg text-notice-danger-fg",
  warning: "border-notice-warning-border bg-notice-warning-bg text-notice-warning-fg",
} as const;

export interface StatePanelProps {
  kind: StatePanelKind;
  title?: string;
  description?: React.ReactNode;
  /** Override the preset icon. */
  icon?: IconProps["icon"];
  /** Actions, typically `<Button>`s. */
  actions?: React.ReactNode;
  /** Extra block between the description and actions (e.g. a troubleshooting list). */
  details?: React.ReactNode;
  /** Mono footer line, e.g. `Target schema: sys_incident_queue`. */
  footer?: React.ReactNode;
  /** Number of skeleton rows for `loading`. */
  skeletonRows?: number;
  /** Text above the skeleton while loading. */
  loadingLabel?: string;
  className?: string;
}

const defaults: Record<Exclude<StatePanelKind, "loading">, { title: string; description: string }> = {
  empty: {
    title: "No active incidents in your queue",
    description: "All queues are clear and SLAs are compliant. New incidents appear here in real time.",
  },
  "no-results": {
    title: "No incidents match your query",
    description: "Nothing matched the current search and filters.",
  },
  error: {
    title: "Couldn’t reach the incident gateway",
    description: "The request failed. Your draft is kept locally; retry in a moment.",
  },
  forbidden: {
    title: "403 Forbidden",
    description: "Your role is not authorized to access this resource.",
  },
  "not-found": {
    title: "Incident not found",
    description: "The record may have been merged, unindexed, or purged under retention policy.",
  },
  success: {
    title: "Done",
    description: "The action completed successfully.",
  },
};

/** Full-panel state surface. Pure presentation: caller picks the `kind`. */
export function StatePanel({
  kind,
  title,
  description,
  icon,
  actions,
  details,
  footer,
  skeletonRows = 3,
  loadingLabel = "Synchronizing live data…",
  className,
}: StatePanelProps) {
  if (kind === "loading") {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-live="polite"
        className={cn("flex flex-col gap-3 rounded-lg border border-border bg-card p-4", className)}
      >
        <p className="text-body-md text-muted-foreground">{loadingLabel}</p>
        {Array.from({ length: skeletonRows }, (_, i) => (
          <div key={i} className="flex gap-3">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-14" />
          </div>
        ))}
        {footer && <div className="mono-data mt-1 text-muted-foreground">{footer}</div>}
      </div>
    );
  }

  const p = presets[kind];
  const d = defaults[kind];
  return (
    <div
      role={p.role}
      className={cn("flex flex-col gap-3 rounded-lg border p-5", toneBox[p.tone === "neutral" ? "neutral" : p.tone], className)}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-md border bg-card",
            p.tone === "success" && "border-notice-success-border text-notice-success-fg",
            p.tone === "danger" && "border-notice-danger-border text-notice-danger-fg",
            p.tone === "neutral" && "border-border text-muted-foreground",
          )}
        >
          <Icon icon={icon ?? p.icon} size={18} />
        </span>
        <div className="min-w-0">
          <p className="text-headline-sm text-foreground">{title ?? d.title}</p>
          <div className="mt-0.5 text-body-md text-muted-foreground">{description ?? d.description}</div>
        </div>
      </div>
      {details && <div className="rounded-md border border-border bg-card p-3 text-body-sm text-foreground">{details}</div>}
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      {footer && <div className="mono-data text-muted-foreground">{footer}</div>}
    </div>
  );
}

/** Convenience icon for “warning” banners that don't fit a `kind`. */
export const StatePanelWarningIcon = Alert02Icon;

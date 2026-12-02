"use client";

import { cva, type VariantProps } from "class-variance-authority";
import {
  Alert02Icon,
  CheckmarkCircle02Icon,
  Cancel01Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

const alertVariants = cva("flex items-start gap-2.5 rounded-lg border p-3", {
  variants: {
    tone: {
      error:
        "border-priority-critical-border bg-priority-critical-bg text-priority-critical-fg",
      warning:
        "border-status-pending-border bg-status-pending-bg text-status-pending-fg",
      success:
        "border-status-resolved-border bg-status-resolved-bg text-status-resolved-fg",
      info: "border-status-assigned-border bg-status-assigned-bg text-status-assigned-fg",
    },
  },
  defaultVariants: { tone: "info" },
});

const icons = {
  error: Alert02Icon,
  warning: Alert02Icon,
  success: CheckmarkCircle02Icon,
  info: InformationCircleIcon,
} as const;

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof alertVariants> {
  title: React.ReactNode;
  /** When provided, renders a dismiss button. */
  onDismiss?: () => void;
}

/** Inline notice / toast body. Tinted fill, no shadow. */
export function Alert({
  tone = "info",
  title,
  onDismiss,
  className,
  children,
  ...props
}: AlertProps) {
  const t = tone ?? "info";
  return (
    <div
      role={t === "error" ? "alert" : "status"}
      className={cn(alertVariants({ tone: t }), className)}
      {...props}
    >
      <Icon icon={icons[t]} size={16} className="mt-0.5" />
      <div className="min-w-0 flex-1">
        <p className="text-headline-sm">{title}</p>
        {children && <div className="mt-0.5 text-body-md">{children}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className="rounded-sm p-0.5 hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
        >
          <Icon icon={Cancel01Icon} size={14} />
        </button>
      )}
    </div>
  );
}

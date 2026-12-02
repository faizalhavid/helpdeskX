import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Compact rectangular badge: 20–22px high, 4px radius, tinted fill + solid
 * border + high-contrast text. Never a pill.
 */
export const badgeVariants = cva(
  "inline-flex h-5 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border px-1.5 text-label-sm uppercase",
  {
    variants: {
      tone: {
        neutral: "border-border bg-muted text-muted-foreground",
        dark: "border-primary bg-primary text-primary-foreground",
        accent: "border-accent/30 bg-accent-soft text-accent",
        destructive:
          "border-priority-critical-border bg-priority-critical-bg text-destructive",
        warning:
          "border-status-pending-border bg-status-pending-bg text-status-pending-fg",
        // lifecycle
        new: "border-status-new-border bg-status-new-bg text-status-new-fg",
        assigned:
          "border-status-assigned-border bg-status-assigned-bg text-status-assigned-fg",
        "in-progress":
          "border-status-in-progress-border bg-status-in-progress-bg text-status-in-progress-fg",
        pending:
          "border-status-pending-border bg-status-pending-bg text-status-pending-fg",
        resolved:
          "border-status-resolved-border bg-status-resolved-bg text-status-resolved-fg",
        closed:
          "border-status-closed-border bg-status-closed-bg text-status-closed-fg",
        // priority
        low: "border-priority-low-border bg-priority-low-bg text-priority-low-fg",
        medium:
          "border-priority-medium-border bg-priority-medium-bg text-priority-medium-fg",
        high: "border-priority-high-border bg-priority-high-bg text-priority-high-fg",
        critical:
          "border-priority-critical-border bg-priority-critical-bg text-priority-critical-fg",
      },
      mono: {
        true: "mono-data text-label-sm",
        false: "",
      },
    },
    defaultVariants: { tone: "neutral", mono: false },
  },
);

export type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>["tone"]>;

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Show a leading status dot in the current text color. */
  dot?: boolean;
}

export function Badge({ className, tone, mono, dot, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone, mono }), className)} {...props}>
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

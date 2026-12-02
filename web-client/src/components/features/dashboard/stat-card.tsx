import type { IconSvgElement } from "@hugeicons/react";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: string;
  /** Secondary text next to the value, e.g. “active”. */
  unit?: string;
  icon?: IconSvgElement;
  tone?: "default" | "critical" | "accent";
  loading?: boolean;
  /** Footer line, e.g. “14 New · 18 In Prog”. */
  footnote?: string;
  className?: string;
}

const valueTone = {
  default: "text-foreground",
  critical: "text-destructive",
  accent: "text-accent",
} as const;

const iconTone = {
  default: "bg-muted text-muted-foreground",
  critical: "bg-priority-critical-bg text-destructive",
  accent: "bg-accent-soft text-accent",
} as const;

/** KPI tile used on the operational overview. Metrics render mono/tabular. */
export function StatCard({
  label,
  value,
  unit,
  icon,
  tone = "default",
  loading,
  footnote,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("flex items-start justify-between gap-3", className)}>
      <div className="min-w-0">
        <p className="text-label-sm uppercase text-muted-foreground">{label}</p>
        {loading ? (
          <Skeleton className="mt-2 h-7 w-24" />
        ) : (
          <p className="mt-1 flex items-baseline gap-1.5">
            <span className={cn("mono-data text-headline-xl", valueTone[tone])}>
              {value}
            </span>
            {unit && <span className="text-body-md text-muted-foreground">{unit}</span>}
          </p>
        )}
        {footnote && !loading && (
          <p className="mono-data mt-1 text-muted-foreground">{footnote}</p>
        )}
      </div>
      {icon && (
        <span className={cn("flex size-8 items-center justify-center rounded-md", iconTone[tone])}>
          <Icon icon={icon} size={16} />
        </span>
      )}
    </Card>
  );
}

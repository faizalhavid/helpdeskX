import { Badge, type BadgeTone } from "@/components/ui/badge";
import {
  PRIORITY_LABEL,
  PRIORITY_TIER,
  type IncidentPriorityValue,
  type IncidentStatusValue,
} from "./types";

const STATUS_TONE: Record<IncidentStatusValue, BadgeTone> = {
  NEW: "new",
  ASSIGNED: "assigned",
  IN_PROGRESS: "in-progress",
  PENDING: "pending",
  RESOLVED: "resolved",
  CLOSED: "closed",
};

export interface IncidentStatusBadgeProps {
  status: IncidentStatusValue;
  className?: string;
}

/** Lifecycle badge. Uses the SCREAMING_SNAKE token text from the design system. */
export function IncidentStatusBadge({ status, className }: IncidentStatusBadgeProps) {
  return (
    <Badge tone={STATUS_TONE[status]} mono className={className}>
      {status}
    </Badge>
  );
}

export interface IncidentPriorityBadgeProps {
  priority: IncidentPriorityValue;
  /** `label` → CRITICAL, `tier` → P1, `both` → CRITICAL (P1). */
  display?: "label" | "tier" | "both";
  className?: string;
}

export function IncidentPriorityBadge({
  priority,
  display = "label",
  className,
}: IncidentPriorityBadgeProps) {
  const tier = PRIORITY_TIER[priority];
  const label = PRIORITY_LABEL[priority].toUpperCase();
  const text =
    display === "tier" ? tier : display === "both" ? `${label} (${tier})` : label;
  return (
    <Badge
      tone={priority.toLowerCase() as BadgeTone}
      dot={priority === "CRITICAL" || priority === "HIGH"}
      className={className}
    >
      {text}
    </Badge>
  );
}

import { CheckmarkCircle02Icon, MinusSignCircleIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";


export interface Capability {
  label: string;
  /** `false` renders a muted “cannot” row. */
  allowed: boolean;
}

export interface CapabilityListProps {
  items: Capability[];
  className?: string;
}

/** Granted / denied permission rows (role cards and user entitlements). */
export function CapabilityList({ items, className }: CapabilityListProps) {
  return (
    <ul className={cn("flex flex-col gap-1.5", className)}>
      {items.map((c, i) => (
        <li key={i} className="flex items-start gap-2 text-body-md">
          <Icon
            icon={c.allowed ? CheckmarkCircle02Icon : MinusSignCircleIcon}
            size={16}
            className={cn("mt-0.5", c.allowed ? "text-accent" : "text-muted-foreground")}
          />
          <span className={c.allowed ? undefined : "text-muted-foreground"}>
            {c.allowed ? null : <span className="sr-only">Not permitted: </span>}
            {c.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

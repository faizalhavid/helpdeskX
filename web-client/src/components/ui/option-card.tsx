"use client";

import { cn } from "@/lib/utils";
import { Badge, type BadgeTone } from "./badge";
import { Icon, type IconProps } from "./icon";

export interface OptionCardProps {
  /** Radio group name. */
  name: string;
  value: string;
  checked: boolean;
  onSelect: (value: string) => void;
  title: string;
  description?: React.ReactNode;
  /** Right-aligned tag, e.g. `TIER 2`, `15M RESPONSE`. */
  tag?: string;
  tagTone?: BadgeTone;
  /** Mono footer (capabilities shorthand). */
  meta?: string;
  icon?: IconProps["icon"];
  disabled?: boolean;
  className?: string;
}

/**
 * Radio presented as a selectable card: role picker (Create/Edit User),
 * system-domain and urgency matrix (Create Incident).
 */
export function OptionCard({
  name,
  value,
  checked,
  onSelect,
  title,
  description,
  tag,
  tagTone = "neutral",
  meta,
  icon,
  disabled,
  className,
}: OptionCardProps) {
  return (
    <label
      className={cn(
        "relative flex cursor-pointer flex-col gap-1.5 rounded-lg border p-3 transition-colors",
        "focus-within:ring-2 focus-within:ring-ring/30",
        checked ? "border-accent bg-accent-soft" : "border-border bg-card hover:bg-row-hover",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onSelect(value)}
        className="peer sr-only"
      />
      <span className="flex items-center gap-2">
        <span
          aria-hidden
          className={cn(
            "flex size-4 shrink-0 items-center justify-center rounded-full border",
            checked ? "border-accent" : "border-input bg-card",
          )}
        >
          {checked && <span className="size-2 rounded-full bg-accent" />}
        </span>
        {icon && <Icon icon={icon} size={16} className="text-muted-foreground" />}
        <span className="flex-1 text-body-md font-medium">{title}</span>
        {tag && (
          <Badge tone={tagTone} mono>
            {tag}
          </Badge>
        )}
      </span>
      {description && <span className="pl-6 text-body-sm text-muted-foreground">{description}</span>}
      {meta && <span className="mono-data pl-6 text-body-sm text-muted-foreground">{meta}</span>}
    </label>
  );
}

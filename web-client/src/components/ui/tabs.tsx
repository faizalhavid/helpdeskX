"use client";

import { cn } from "@/lib/utils";

export interface TabItem {
  value: string;
  label: string;
  /** Count chip next to the label. */
  count?: number;
  /** Tint the count chip red (e.g. unassigned / critical). */
  urgent?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onValueChange: (value: string) => void;
  /** Accessible name for the tablist. */
  "aria-label": string;
  /** `underline` (desktop) or `chips` (horizontally scrollable, touch-friendly). */
  variant?: "underline" | "chips";
  className?: string;
}

/** Controlled underline tabs with count chips (queue filter strip). */
export function Tabs({ items, value, onValueChange, variant = "underline", className, ...rest }: TabsProps) {
  const chips = variant === "chips";
  return (
    <div
      role="tablist"
      aria-label={rest["aria-label"]}
      className={cn(
        chips
          ? "scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4"
          : "scrollbar-none flex items-end gap-1 overflow-x-auto border-b border-border",
        className,
      )}
    >
      {items.map((t) => {
        const active = t.value === value;
        return (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onValueChange(t.value)}
            className={cn(
              "flex shrink-0 items-center gap-2 text-body-md font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
              chips
                ? cn(
                    "h-10 rounded-md border px-3",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground",
                  )
                : cn(
                    "-mb-px h-9 border-b-2 px-3",
                    active
                      ? "border-primary text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  ),
            )}
          >
            {t.label}
            {t.count !== undefined && (
              <span
                className={cn(
                  "mono-data rounded-md px-1.5 text-label-sm",
                  t.urgent
                    ? "bg-priority-critical-bg text-destructive"
                    : chips && active
                      ? "bg-primary-foreground/15 text-primary-foreground"
                      : "bg-muted text-muted-foreground",
                )}
              >
                {t.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

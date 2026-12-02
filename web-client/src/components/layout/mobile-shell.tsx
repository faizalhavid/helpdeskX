import type { IconSvgElement } from "@hugeicons/react";
import { ArrowLeft01Icon, UserIcon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { cn } from "@/lib/utils";
import { Brand } from "./brand";

/* ------------------------------------------------------------------ Header */

export interface MobileHeaderProps {
  /** Brand subtitle, e.g. “Incidents Hub”. */
  subtitle?: string;
  /** Role / scope chip in the corner, e.g. `L2 Ops`. */
  scopeLabel?: string;
  onProfileClick?: () => void;
  className?: string;
}

/** Top bar for the phone frame: brand, scope chip, profile button (44px target). */
export function MobileHeader({ subtitle, scopeLabel, onProfileClick, className }: MobileHeaderProps) {
  return (
    <header className={cn("flex items-center justify-between gap-2 border-b border-border bg-card px-4 py-2.5", className)}>
      <Brand subtitle={subtitle} />
      <div className="flex items-center gap-2">
        {scopeLabel && <Badge tone="accent">{scopeLabel}</Badge>}
        <IconButton icon={UserIcon} label="Profile" variant="solid" size="lg" onClick={onProfileClick} />
      </div>
    </header>
  );
}

export interface MobileSubHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  /** Right-aligned slot (status chip, actions). */
  trailing?: React.ReactNode;
  className?: string;
}

/** Back-arrow title row used on detail and create screens. */
export function MobileSubHeader({ title, subtitle, onBack, trailing, className }: MobileSubHeaderProps) {
  return (
    <div className={cn("flex items-center gap-3 border-b border-border bg-card px-4 py-2.5", className)}>
      {onBack && <IconButton icon={ArrowLeft01Icon} label="Back" variant="secondary" size="lg" onClick={onBack} />}
      <div className="min-w-0 flex-1 leading-tight">
        <h1 className="truncate text-headline-md">{title}</h1>
        {subtitle && <p className="mono-data truncate text-muted-foreground">{subtitle}</p>}
      </div>
      {trailing}
    </div>
  );
}

/* --------------------------------------------------------------- Bottom nav */

export interface BottomNavItem {
  id: string;
  label: string;
  icon: IconSvgElement;
  /** The centre “create” affordance renders as a raised square. */
  primary?: boolean;
  badge?: number;
}

export interface BottomNavProps {
  items: BottomNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

/** 5-slot bottom tab bar. Touch targets ≥44px; respects the iOS safe-area inset. */
export function BottomNav({ items, activeId, onSelect, className }: BottomNavProps) {
  return (
    <nav
      aria-label="Primary"
      className={cn("pb-safe grid border-t border-border bg-card", className)}
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map((it) => {
        const active = it.id === activeId;
        return (
          <button
            key={it.id}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onSelect?.(it.id)}
            className={cn(
              "relative flex min-h-14 flex-col items-center justify-center gap-0.5 text-label-sm transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/30",
              active ? "text-accent" : "text-muted-foreground",
            )}
          >
            <span
              className={cn(
                "flex items-center justify-center rounded-md",
                it.primary ? "size-9 bg-primary text-primary-foreground" : "h-7 w-12",
                !it.primary && active && "bg-accent-soft",
              )}
            >
              <Icon icon={it.icon} size={it.primary ? 20 : 18} />
            </span>
            <span className={cn(it.primary && "text-muted-foreground")}>{it.label}</span>
            {it.badge ? (
              <span className="mono-data absolute right-[28%] top-1 rounded-md bg-destructive px-1 text-label-sm text-destructive-foreground">
                {it.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}

/* ------------------------------------------------------------- Action bar */

export interface MobileActionBarProps {
  children: React.ReactNode;
  className?: string;
}

/** Sticky bottom action row (Cancel / Submit). Sits above `BottomNav` or alone. */
export function MobileActionBar({ children, className }: MobileActionBarProps) {
  return (
    <div className={cn("pb-safe sticky bottom-0 z-10 flex items-center gap-2 border-t border-border bg-card p-3", className)}>
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- Frame */

export interface MobileFrameProps {
  header?: React.ReactNode;
  children: React.ReactNode;
  /** Sticky bottom region (action bar and/or bottom nav). */
  footer?: React.ReactNode;
  /** Render as a bordered 390px device frame (showcase) vs full-bleed. */
  framed?: boolean;
  className?: string;
}

/** Phone-sized column: header / scrolling body / footer. */
export function MobileFrame({ header, children, footer, framed, className }: MobileFrameProps) {
  return (
    <div
      className={cn(
        "relative flex w-full max-w-phone flex-col overflow-hidden bg-background",
        framed && "h-[44rem] rounded-xl border border-border",
        className,
      )}
    >
      {header}
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      {footer}
    </div>
  );
}

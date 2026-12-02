import type { IconSvgElement } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import { Brand } from "./brand";

export interface SidebarNavItem {
  id: string;
  label: string;
  icon?: IconSvgElement;
  /** Count chip. */
  count?: number;
  /** Chip tint for escalation counts. */
  countTone?: "neutral" | "accent" | "critical";
  href?: string;
}

export interface SidebarNavSection {
  id: string;
  /** Uppercase section label, e.g. OPERATIONS. */
  label: string;
  items: SidebarNavItem[];
}

export interface SidebarProps {
  sections: SidebarNavSection[];
  /** `id` of the active item. */
  activeId?: string;
  /**
   * Link renderer so the shell stays router-agnostic. Defaults to `<a>`.
   * Pass `next/link` from the consuming route.
   */
  renderLink?: (props: {
    href: string;
    className: string;
    children: React.ReactNode;
    "aria-current"?: "page";
  }) => React.ReactNode;
  /** Slot above the nav (role switcher). */
  header?: React.ReactNode;
  /** Slot at the bottom (system status, docs link). */
  footer?: React.ReactNode;
  brandSubtitle?: string;
  className?: string;
}

const countTones = {
  neutral: "bg-muted text-muted-foreground",
  accent: "bg-accent-soft text-accent",
  critical: "bg-priority-critical-bg text-destructive",
} as const;

/** Fixed utility sidebar. Pure presentation: nav model comes in via props. */
export function Sidebar({
  sections,
  activeId,
  renderLink,
  header,
  footer,
  brandSubtitle,
  className,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-full w-sidebar shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
        className,
      )}
    >
      <div className="flex h-12 items-center border-b border-sidebar-border px-4">
        <Brand subtitle={brandSubtitle} />
      </div>
      {header && <div className="border-b border-sidebar-border p-3">{header}</div>}

      <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-3">
        {sections.map((section) => (
          <div key={section.id} className="mb-4">
            <p className="px-2 pb-1 text-label-sm uppercase text-muted-foreground">
              {section.label}
            </p>
            <ul className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const active = item.id === activeId;
                const cls = cn(
                  "flex h-8 items-center gap-2 rounded-md px-2 text-body-md transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
                  active
                    ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                );
                const content = (
                  <>
                    {item.icon && <Icon icon={item.icon} size={14} />}
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.count !== undefined && (
                      <span
                        className={cn(
                          "mono-data rounded-md px-1.5 text-label-sm",
                          countTones[item.countTone ?? "neutral"],
                        )}
                      >
                        {item.count}
                      </span>
                    )}
                  </>
                );
                const href = item.href ?? "#";
                const current = active ? ("page" as const) : undefined;
                return (
                  <li key={item.id}>
                    {renderLink ? (
                      renderLink({
                        href,
                        className: cls,
                        children: content,
                        "aria-current": current,
                      })
                    ) : (
                      <a href={href} className={cls} aria-current={current}>
                        {content}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {footer && <div className="border-t border-sidebar-border p-3">{footer}</div>}
    </aside>
  );
}

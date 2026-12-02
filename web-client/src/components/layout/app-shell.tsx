"use client";

import { BottomSheet } from "@/components/ui/bottom-sheet";
import { cn } from "@/lib/utils";

export interface AppShellProps {
  /** `<Sidebar />`. Persistent at `lg`+, a left drawer below. */
  sidebar: React.ReactNode;
  /** `<Topbar />`. Pass `onMenuClick` to it to open the drawer. */
  topbar: React.ReactNode;
  children: React.ReactNode;
  /** Optional right-hand detail pane: persistent at `xl` (≥1280px). */
  detailPane?: React.ReactNode;
  /** Drawer state (controlled). Omit to disable the drawer. */
  navOpen?: boolean;
  onNavOpenChange?: (open: boolean) => void;
  /**
   * Tablet slide-over for the detail pane (768–1279px): controlled.
   * Below `xl` the detail pane is shown here instead of inline.
   */
  detailOpen?: boolean;
  onDetailOpenChange?: (open: boolean) => void;
  detailTitle?: string;
  className?: string;
}

/**
 * Operational frame. Breakpoints follow the Stitch spec:
 *  - ≥1280px (xl): 3 columns — sidebar / main / detail pane
 *  - 1024–1279px (lg): sidebar + main; detail becomes a slide-over
 *  - <1024px: main only; sidebar becomes a drawer
 * Layout only — no routing or data.
 */
export function AppShell({
  sidebar,
  topbar,
  children,
  detailPane,
  navOpen = false,
  onNavOpenChange,
  detailOpen = false,
  onDetailOpenChange,
  detailTitle = "Details",
  className,
}: AppShellProps) {
  return (
    <div className={cn("flex h-dvh w-full overflow-hidden bg-background", className)}>
      <div className="hidden lg:block">{sidebar}</div>
      <div className="flex min-w-0 flex-1 flex-col">
        {topbar}
        <div className="flex min-h-0 flex-1">
          <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
          {detailPane && (
            <aside className="hidden w-96 shrink-0 overflow-y-auto border-l border-border bg-card xl:block">
              {detailPane}
            </aside>
          )}
        </div>
      </div>

      {onNavOpenChange && (
        <div className="lg:hidden">
          <BottomSheet open={navOpen} onOpenChange={onNavOpenChange} side="left" title="Navigation">
            {sidebar}
          </BottomSheet>
        </div>
      )}
      {detailPane && onDetailOpenChange && (
        <div className="xl:hidden">
          <BottomSheet open={detailOpen} onOpenChange={onDetailOpenChange} side="right" title={detailTitle}>
            {detailPane}
          </BottomSheet>
        </div>
      )}
    </div>
  );
}

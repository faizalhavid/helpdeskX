"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Add01Icon,
  ArrowUp01Icon,
  BookOpen01Icon,
  DashboardSquare01Icon,
  Ticket01Icon,
} from "@hugeicons/core-free-icons";
import { AppShell } from "@/components/layout/app-shell";
import { Sidebar, type SidebarNavSection } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useAuthStore } from "@/lib/stores/auth-store";

const NAV: SidebarNavSection[] = [
  {
    id: "ops",
    label: "Operations",
    items: [
      { id: "overview", label: "Overview / Analytics", icon: DashboardSquare01Icon, href: "/dashboards" },
      { id: "queue", label: "Incident Queue", icon: Ticket01Icon, href: "/incidents", count: 24 },
      { id: "escalated", label: "Escalated (L2)", icon: ArrowUp01Icon, count: 5, countTone: "accent" },
    ],
  },
];

const noop = () => () => {};

/** Operational frame (sidebar + topbar) for the dashboards segment. */
export default function DashboardsLayout({ children }: { children: React.ReactNode }) {
  const [navOpen, setNavOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  // The auth store is persisted to localStorage; only read it after hydration
  // so server and first client render agree.
  const hydrated = useSyncExternalStore(noop, () => true, () => false);

  const topbarUser =
    hydrated && user
      ? { name: user.profile?.fullname || user.username, role: user.role }
      : undefined;

  return (
    <AppShell
      navOpen={navOpen}
      onNavOpenChange={setNavOpen}
      sidebar={
        <Sidebar
          sections={NAV}
          activeId="overview"
          brandSubtitle="Operations Console"
          footer={
            <Link
              href="/design-system"
              className="flex h-8 items-center gap-2 rounded-md px-2 text-body-md text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
            >
              <Icon icon={BookOpen01Icon} size={14} />
              Documentation / Runbooks
            </Link>
          }
          renderLink={({ href, className, children, ...rest }) =>
            href === "#" ? (
              <span className={className} aria-disabled="true">
                {children}
              </span>
            ) : (
              <Link href={href} className={className} {...rest}>
                {children}
              </Link>
            )
          }
        />
      }
      topbar={
        <Topbar
          breadcrumbs={["HelpdeskX", "Analytics", "Reporting"]}
          user={topbarUser}
          hasUnread
          onMenuClick={() => setNavOpen(true)}
          actions={
            <Button variant="accent" size="compact" leadingIcon={Add01Icon}>
              New incident
            </Button>
          }
        />
      }
    >
      {children}
    </AppShell>
  );
}

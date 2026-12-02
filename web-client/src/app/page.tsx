import Link from "next/link";
import {
  ArrowRight01Icon,
  Alert02Icon,
  CommandLineIcon,
  Timer02Icon,
} from "@hugeicons/core-free-icons";
import { Brand } from "@/components/layout/brand";
import { PageContainer } from "@/components/layout/page-container";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { IncidentPriorityBadge, IncidentStatusBadge } from "@/components/features/incident/incident-status-badge";
import { cn } from "@/lib/utils";

const PRINCIPLES = [
  {
    icon: Alert02Icon,
    title: "Triage by urgency",
    body: "Critical and high-priority incidents surface first, with SLA clocks that stay visible while you work.",
  },
  {
    icon: CommandLineIcon,
    title: "Keyboard-first",
    body: "Search, filter and act without leaving the keyboard. Predictable controls, instant feedback.",
  },
  {
    icon: Timer02Icon,
    title: "Built for density",
    body: "Compact tables and split panes keep the whole queue in view during an active incident.",
  },
];

const PREVIEW = [
  { key: "INC-0042", title: "Core switch stack offline in Building B", p: "CRITICAL", s: "IN_PROGRESS" },
  { key: "INC-0044", title: "VPN gateway dropping connections intermittently", p: "HIGH", s: "PENDING" },
  { key: "INC-0043", title: "Unable to access corporate email via Outlook", p: "MEDIUM", s: "ASSIGNED" },
] as const;

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border bg-card">
        <PageContainer className="flex h-12 items-center justify-between">
          <Brand />
          <Link href="/design-system" className={cn(buttonVariants({ variant: "secondary" }))}>
            Design system
          </Link>
        </PageContainer>
      </header>

      <main className="flex-1">
        <PageContainer className="grid gap-10 py-14 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-4">
            <p className="mono-data text-label-sm uppercase text-accent">
              IT incident management
            </p>
            <h1 className="text-headline-xl md:text-[2rem] md:leading-10">
              Clarity under pressure.
            </h1>
            <p className="max-w-lg text-body-lg text-muted-foreground">
              A calm, precise workspace for IT teams to understand, prioritize and resolve
              incidents without unnecessary visual noise.
            </p>
            <div className="flex gap-2">
              <Link
                href="/design-system"
                className={cn(buttonVariants({ variant: "primary", size: "base" }))}
              >
                Explore components
                <Icon icon={ArrowRight01Icon} size={14} />
              </Link>
            </div>
          </div>

          <Card flush aria-label="Example incident queue">
            <div className="border-b border-border px-4 py-2.5 text-headline-sm">
              Incident queue
            </div>
            <ul className="divide-y divide-border">
              {PREVIEW.map((i) => (
                <li
                  key={i.key}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5",
                    i.p === "CRITICAL" && "shadow-[inset_3px_0_0_var(--color-destructive)]",
                  )}
                >
                  <span className="mono-data font-medium">{i.key}</span>
                  <span className="min-w-0 flex-1 truncate text-body-md">{i.title}</span>
                  <IncidentPriorityBadge priority={i.p} />
                  <IncidentStatusBadge status={i.s} />
                </li>
              ))}
            </ul>
          </Card>
        </PageContainer>

        <PageContainer className="grid gap-3 pb-16 md:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <Card key={p.title} className="flex flex-col gap-2">
              <span className="flex size-8 items-center justify-center rounded-md bg-accent-soft text-accent">
                <Icon icon={p.icon} size={16} />
              </span>
              <h2 className="text-headline-sm">{p.title}</h2>
              <p className="text-body-md text-muted-foreground">{p.body}</p>
            </Card>
          ))}
        </PageContainer>
      </main>

      <footer className="border-t border-border bg-card py-4 text-center text-body-sm text-muted-foreground">
        HelpdeskX — IT Incident Management Platform
      </footer>
    </div>
  );
}

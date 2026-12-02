"use client";

import { useState } from "react";
import {
  Add01Icon,
  Alert02Icon,
  CheckmarkCircle02Icon,
  Download01Icon,
  Timer02Icon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons";
import { AppShell } from "@/components/layout/app-shell";
import { PageContainer, SectionWrapper } from "@/components/layout/page-container";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { ActivityStream } from "@/components/features/dashboard/activity-stream";
import { EscalateDialog } from "@/components/features/dashboard/escalate-dialog";
import { QueueSegments } from "@/components/features/dashboard/queue-segments";
import { StatCard } from "@/components/features/dashboard/stat-card";
import { SignInForm } from "@/components/features/auth/sign-in-form";
import { AssignIncidentDialog } from "@/components/features/incident/assign-incident-dialog";
import { IncidentCard } from "@/components/features/incident/incident-card";
import {
  IncidentDetailHeader,
  IncidentPeoplePanel,
  IncidentTimeline,
} from "@/components/features/incident/incident-detail";
import {
  EMPTY_INCIDENT_FILTERS,
  IncidentFilterBar,
  type IncidentFilters,
} from "@/components/features/incident/incident-filter-bar";
import { IncidentFormDialog } from "@/components/features/incident/incident-form";
import {
  IncidentPriorityBadge,
  IncidentStatusBadge,
} from "@/components/features/incident/incident-status-badge";
import { IncidentTable } from "@/components/features/incident/incident-table";
import {
  INCIDENT_PRIORITIES,
  INCIDENT_STATUSES,
  type ViewStatus,
} from "@/components/features/incident/types";
import { Alert } from "@/components/ui/alert";
import { AdminSection } from "./admin-section";
import { MobileSection } from "./mobile-section";
import { UxStatesSection } from "./ux-states-section";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { EmptyState } from "@/components/ui/empty-state";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  activity,
  agents,
  assigneeOptions,
  categories,
  escalationReasons,
  incidentDetail,
  incidents,
  navSections,
  segments,
  timeline,
} from "./mock-data";

const SWATCHES = [
  { name: "Primary slate", token: "--color-primary", cls: "bg-primary" },
  { name: "Canvas", token: "--color-background", cls: "bg-background" },
  { name: "Surface", token: "--color-card", cls: "bg-card" },
  { name: "Muted teal", token: "--color-accent", cls: "bg-accent" },
  { name: "Border", token: "--color-border", cls: "bg-border" },
  { name: "Amber", token: "--color-warning", cls: "bg-warning" },
  { name: "Critical", token: "--color-destructive", cls: "bg-destructive" },
];

const STATES: ViewStatus[] = ["default", "loading", "empty", "error"];

function Specimen({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card flush>
      <CardHeader title={title} />
      <CardBody className="flex flex-col gap-3">{children}</CardBody>
    </Card>
  );
}

/** Design-system showcase: tokens → primitives → feature slices (mock data only). */
export function Showcase() {
  const [tableState, setTableState] = useState<ViewStatus>("default");
  const [tab, setTab] = useState("all");
  const [filters, setFilters] = useState<IncidentFilters>(EMPTY_INCIDENT_FILTERS);
  const [escalateReason, setEscalateReason] = useState("");
  const [dialog, setDialog] = useState<null | "create" | "edit" | "assign" | "escalate">(null);
  const [bannerOpen, setBannerOpen] = useState(true);

  const close = (open: boolean) => !open && setDialog(null);

  return (
    <PageContainer className="pb-16">
      <header className="py-8">
        <p className="mono-data text-label-sm uppercase text-muted-foreground">
          Foundations · v1.0
        </p>
        <h1 className="text-headline-xl">HelpdeskX design system</h1>
        <p className="mt-1 max-w-2xl text-body-lg text-muted-foreground">
          Clarity under pressure. Tokens, primitives and sliced feature components rendered with
          mock data. No feature routes exist yet.
        </p>
      </header>

      {/* ---------------------------------------------------------------- Tokens */}
      <SectionWrapper eyebrow="01" title="Color & status tokens">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {SWATCHES.map((s) => (
            <Card key={s.token} flush>
              <div className={`h-12 rounded-t-lg border-b border-border ${s.cls}`} />
              <div className="p-2.5">
                <p className="text-body-md font-medium">{s.name}</p>
                <p className="mono-data text-muted-foreground">{s.token}</p>
              </div>
            </Card>
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <Specimen title="Lifecycle status">
            <div className="flex flex-wrap gap-2">
              {INCIDENT_STATUSES.map((s) => (
                <IncidentStatusBadge key={s} status={s} />
              ))}
            </div>
          </Specimen>
          <Specimen title="Priority">
            <div className="flex flex-wrap gap-2">
              {INCIDENT_PRIORITIES.map((p) => (
                <IncidentPriorityBadge key={p} priority={p} display="both" />
              ))}
            </div>
          </Specimen>
        </div>
        <Specimen title="Typography">
          <p className="text-headline-xl">Headline XL · 24/32 · 600</p>
          <p className="text-headline-lg">Headline LG · 20/28 · 600</p>
          <p className="text-headline-md">Headline MD · 16/24 · 600</p>
          <p className="text-body-md">Body MD · 13/18 · 400 — Primary ingress router dropping packets.</p>
          <p className="mono-data">
            INC-0042 · 2025-05-14 14:22:01 UTC · SLA 01h 14m 22s · 99.982% uptime
          </p>
        </Specimen>
      </SectionWrapper>

      {/* ----------------------------------------------------------- Primitives */}
      <SectionWrapper eyebrow="02" title="UI primitives">
        <div className="grid gap-3 lg:grid-cols-2">
          <Specimen title="Buttons">
            <div className="flex flex-wrap gap-2">
              <Button>Primary</Button>
              <Button variant="secondary" leadingIcon={Download01Icon}>
                Export CSV
              </Button>
              <Button variant="accent" leadingIcon={CheckmarkCircle02Icon}>
                Resolve incident
              </Button>
              <Button variant="destructive" leadingIcon={Alert02Icon}>
                Escalate
              </Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button disabled>Disabled</Button>
              <Button variant="accent" loading>
                Committing…
              </Button>
              <Button size="compact">Compact 28px</Button>
              <Button size="base" variant="secondary">
                Base 36px
              </Button>
            </div>
          </Specimen>

          <Specimen title="Form controls">
            <Field label="Incident subject" hint="Required" description="Focus shows a 2px teal ring.">
              {(c) => <Input {...c} placeholder="Core switch stack offline" />}
            </Field>
            <Field label="Requester email" error="Enter a valid corporate email.">
              {(c) => <Input {...c} defaultValue="invalid-domain@" />}
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Category">
                {(c) => <Select {...c} options={categories} placeholder="Select category" />}
              </Field>
              <Field label="Disabled">
                {(c) => <Input {...c} disabled value="Read only" readOnly />}
              </Field>
            </div>
            <Field label="Work note" hint="Markdown">
              {(c) => <Textarea {...c} mono rows={3} placeholder="# sh int status…" />}
            </Field>
            <div className="flex gap-4">
              <Checkbox label="Page on-call" defaultChecked />
              <Checkbox label="Broadcast outage" />
            </div>
          </Specimen>

          <Specimen title="Badges, avatars, alerts">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Neutral</Badge>
              <Badge tone="accent">Accent</Badge>
              <Badge tone="warning" dot>
                Warning
              </Badge>
              <Badge tone="destructive">Destructive</Badge>
              <Avatar name="Marcus Reed" presence="online" />
              <Avatar name="Sarah Chen" tone="soft" size="lg" />
            </div>
            {bannerOpen && (
              <Alert tone="error" title="Authentication notice" onDismiss={() => setBannerOpen(false)}>
                Corporate SSO session expired or invalid credentials provided.
              </Alert>
            )}
            <Alert tone="success" title="Incident reassigned">
              INC-0042 assigned to Marcus Reed (L1).
            </Alert>
            <Alert tone="warning" title="SLA breach warning">
              Ticket INC-0044 breaches in 15 minutes.
            </Alert>
          </Specimen>

          <Specimen title="Skeleton, empty & error">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <EmptyState title="Nothing in this queue" description="New incidents appear here as they are reported." />
            <EmptyState
              tone="error"
              icon={Alert02Icon}
              title="Couldn’t load data"
              action={<Button size="compact" variant="secondary">Retry</Button>}
            />
          </Specimen>
        </div>
      </SectionWrapper>

      {/* ------------------------------------------------------- Feature slices */}
      <SectionWrapper
        eyebrow="03"
        title="Incident queue"
        description="Table state is a prop: toggle it to preview every state."
        actions={
          <div role="group" aria-label="Table state" className="flex gap-1">
            {STATES.map((s) => (
              <Button
                key={s}
                size="compact"
                variant={tableState === s ? "primary" : "secondary"}
                onClick={() => setTableState(s)}
              >
                {s}
              </Button>
            ))}
          </div>
        }
      >
        <Tabs
          aria-label="Queue views"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: "all", label: "All active", count: 42 },
            { value: "unassigned", label: "Unassigned", count: 8, urgent: true },
            { value: "mine", label: "Assigned to me", count: 7 },
            { value: "crit", label: "Critical & high", count: 6, urgent: true },
          ]}
        />
        <IncidentFilterBar
          value={filters}
          onChange={setFilters}
          categories={categories}
          assignees={assigneeOptions}
          summary="42 results"
        />
        <IncidentTable
          incidents={incidents}
          status={tableState}
          onClaim={() => undefined}
          onRetry={() => setTableState("default")}
          onClearFilters={() => setFilters(EMPTY_INCIDENT_FILTERS)}
        />
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {incidents.slice(0, 3).map((i, idx) => (
            <IncidentCard key={i.id} incident={i} selected={idx === 1} onSelect={() => undefined} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper eyebrow="04" title="Dashboard widgets">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Unassigned P1/P2" value="1" unit="ticket" tone="critical" icon={Alert02Icon} />
          <StatCard label="L1 response SLA" value="98.4%" tone="accent" icon={Timer02Icon} />
          <StatCard label="Avg triage time" value="4m 12s" icon={Timer02Icon} />
          <StatCard label="Active shift agents" value="4" unit="online" icon={UserMultiple02Icon} loading />
        </div>
        <div className="grid gap-3 lg:grid-cols-2">
          <ActivityStream items={activity} live />
          <QueueSegments
            segments={segments}
            footer={{ text: "SLA policy: 99.5%", actionLabel: "Routing rules" }}
          />
        </div>
      </SectionWrapper>

      <SectionWrapper eyebrow="05" title="Incident detail">
        <IncidentDetailHeader incident={incidentDetail} />
        <div className="grid gap-3 lg:grid-cols-[1fr_20rem]">
          <IncidentTimeline events={timeline} />
          <IncidentPeoplePanel incident={incidentDetail} />
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <IncidentTimeline events={[]} status="loading" />
          <IncidentTimeline events={[]} status="empty" />
          <IncidentTimeline events={[]} status="error" onRetry={() => undefined} />
        </div>
      </SectionWrapper>

      <SectionWrapper
        eyebrow="06"
        title="Modals"
        actions={
          <>
            <Button variant="secondary" leadingIcon={Add01Icon} onClick={() => setDialog("create")}>
              Create
            </Button>
            <Button variant="secondary" onClick={() => setDialog("edit")}>
              Edit
            </Button>
            <Button variant="secondary" onClick={() => setDialog("assign")}>
              Assign
            </Button>
            <Button variant="destructive" onClick={() => setDialog("escalate")}>
              Escalate
            </Button>
          </>
        }
      >
        <p className="text-body-md text-muted-foreground">
          Built on Base UI Dialog: focus trap, Esc to close, scroll lock.
        </p>
      </SectionWrapper>

      <SectionWrapper eyebrow="08" title="Auth">
        <div className="rounded-lg border border-border bg-background p-6">
          <SignInForm errorMessage="Corporate single sign-on session expired or invalid credentials provided." onSubmit={() => undefined} />
        </div>
      </SectionWrapper>

      <SectionWrapper eyebrow="09" title="App shell (layout only)">
        <div className="h-[28rem] overflow-hidden rounded-lg border border-border">
          <AppShell
            className="h-full"
            sidebar={
              <Sidebar
                sections={navSections}
                activeId="queue"
                brandSubtitle="Operations Console"
              />
            }
            topbar={
              <Topbar
                breadcrumbs={["HelpdeskX", "Agent Console", "Triage & Queue"]}
                user={{ name: "Marcus Reed", role: "L1 Senior Agent" }}
                hasUnread
                actions={
                  <Button variant="accent" size="compact" leadingIcon={Add01Icon}>
                    New incident
                  </Button>
                }
              />
            }
          >
            <div className="p-4 text-body-md text-muted-foreground">
              Page content renders here. Sidebar collapses below the <code className="mono-data">lg</code> breakpoint.
            </div>
          </AppShell>
        </div>
      </SectionWrapper>

      <UxStatesSection />
      <AdminSection />
      <MobileSection />

      <IncidentFormDialog
        key={dialog === "edit" ? "edit" : "create"}
        open={dialog === "create" || dialog === "edit"}
        onOpenChange={close}
        mode={dialog === "edit" ? "edit" : "create"}
        ticketNumber={dialog === "edit" ? "INC-0043" : undefined}
        categories={categories}
        defaultValues={
          dialog === "edit"
            ? { title: "Unable to access corporate email", categoryId: "mail", priority: "MEDIUM" }
            : undefined
        }
        onSubmit={() => setDialog(null)}
      />
      <AssignIncidentDialog
        open={dialog === "assign"}
        onOpenChange={close}
        ticketNumber="INC-0042"
        agents={agents}
        defaultAgentId="marcus"
        onAssign={() => setDialog(null)}
      />
      <EscalateDialog
        open={dialog === "escalate"}
        onOpenChange={close}
        ticketNumber="INC-0042"
        reasons={escalationReasons}
        reason={escalateReason}
        onReasonChange={setEscalateReason}
        onConfirm={() => setDialog(null)}
      />
    </PageContainer>
  );
}

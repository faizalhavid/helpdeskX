"use client";

import { useState } from "react";
import { Add01Icon, Download01Icon, MoreHorizontalIcon, UserAdd01Icon } from "@hugeicons/core-free-icons";
import {
  AdminMetricCard,
  AuditStream,
  DistributionCard,
} from "@/components/features/admin/admin-overview";
import { CategoryForm } from "@/components/features/admin/category-form";
import { CategoryTable } from "@/components/features/admin/category-table";
import { DeactivateUserDialog } from "@/components/features/user/deactivate-user-dialog";
import { RoleGrid } from "@/components/features/user/role-card";
import { AccessScopeSummary } from "@/components/features/user/role-picker";
import { UserDetailView } from "@/components/features/user/user-detail";
import { UserForm } from "@/components/features/user/user-form";
import { EMPTY_USER_FILTERS, UserFilterBar, type UserFilters } from "@/components/features/user/user-filter-bar";
import { UserTable } from "@/components/features/user/user-table";
import { PageHeader } from "@/components/layout/page-header";
import { SectionWrapper } from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { IconButton } from "@/components/ui/icon-button";
import { Pagination } from "@/components/ui/pagination";
import { SegmentedBar } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import type { ViewStatus } from "@/components/ui/view-status";
import {
  auditEntries,
  categoryRows,
  departments,
  directoryUsers,
  lifecycleRows,
  priorityOptions,
  queueOptions,
  reassignOptions,
  roleCards,
  sarahCaps,
  sarahProfile,
  sarahSecurity,
  sarahSla,
  sarahVelocity,
  sarahWorkload,
} from "./mock-data-extra";

const STATES: ViewStatus[] = ["default", "loading", "empty", "error"];

function StateToggle({ value, onChange }: { value: ViewStatus; onChange: (s: ViewStatus) => void }) {
  return (
    <div role="group" aria-label="View state" className="flex gap-1">
      {STATES.map((s) => (
        <Button key={s} size="compact" variant={value === s ? "primary" : "secondary"} onClick={() => onChange(s)}>
          {s}
        </Button>
      ))}
    </div>
  );
}

/** Administration, user, role & category slices. */
export function AdminSection() {
  const [userState, setUserState] = useState<ViewStatus>("default");
  const [catState, setCatState] = useState<ViewStatus>("default");
  const [filters, setFilters] = useState<UserFilters>(EMPTY_USER_FILTERS);
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [selectedCat, setSelectedCat] = useState<string>("c1");
  const [deactivate, setDeactivate] = useState(false);
  const [mfa, setMfa] = useState(true);

  return (
    <>
      <SectionWrapper eyebrow="11" title="Administration overview">
        <PageHeader
          title="Administration overview"
          badges={<Badge tone="accent" mono>Production cluster (US-EAST-1)</Badge>}
          description="Directory sync: active · synced 4m ago via Okta SCIM v2.1"
          actions={
            <>
              <Button variant="secondary" leadingIcon={Download01Icon}>Export audit CSV</Button>
              <Button leadingIcon={UserAdd01Icon}>Add user</Button>
            </>
          }
          className="py-0"
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <AdminMetricCard
            metric={{ label: "Total users", value: "148", qualifier: "Provisioned", rows: [
              { label: "Requesters", value: "112" }, { label: "L1 triage agents", value: "28" }, { label: "L2 escalation", value: "6" }, { label: "System admins", value: "2" },
            ] }}
          />
          <AdminMetricCard
            metric={{ label: "Active / 30d volume", value: "42", qualifier: "Active", qualifierTone: "muted", rows: [
              { label: "SLA adherence", value: "99.2% OK", tone: "accent" }, { label: "Avg MTTR (MTD)", value: "38 mins" }, { label: "Breach risk (<2h)", value: "1 ticket", tone: "critical" },
            ] }}
          />
          <AdminMetricCard
            metric={{ label: "Incident taxonomies", value: "6", qualifier: "Active top-level", rows: [
              { label: "Routing coverage", value: "100% full", tone: "accent" }, { label: "Unmapped triggers", value: "0 detected" }, { label: "Auto-dispatch rules", value: "18 enabled" },
            ] }}
          />
          <AdminMetricCard metric={{ label: "Identity & auth health", value: "99.98%", qualifier: "Operational" }} loading />
        </div>
        <div className="grid gap-3 lg:grid-cols-2">
          <DistributionCard title="Active lifecycle status distribution" meta="42 in-flight / 49 resolved (24h)" rows={lifecycleRows} />
          <DistributionCard title="Active priority & escalation ratio" rows={[]} status="loading" />
        </div>
        <AuditStream
          entries={auditEntries}
          summary="Showing 4 of 1,489 recorded entries"
          pager={<Pagination page={1} pageCount={298} onPageChange={() => undefined} className="border-0 bg-transparent p-0" />}
        />
      </SectionWrapper>

      <SectionWrapper eyebrow="12" title="User management" actions={<StateToggle value={userState} onChange={setUserState} />}>
        <UserFilterBar value={filters} onChange={setFilters} departments={departments} />
        <UserTable
          users={directoryUsers}
          status={userState}
          emptyKind={filters.keyword ? "no-results" : "empty"}
          selectable
          selectedIds={selected}
          onSelectionChange={setSelected}
          renderActions={() => <IconButton icon={MoreHorizontalIcon} label="Row actions" size="sm" />}
          pagination={{ page, pageCount: 18, onPageChange: setPage, summary: "Showing 1–6 of 148 users" }}
          onRetry={() => setUserState("default")}
          emptyAction={<Button leadingIcon={Add01Icon} size="compact">Create user</Button>}
        />
        {selected.length > 0 && (
          <div role="status" className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card p-3">
            <span className="text-body-md"><span className="mono-data font-medium">{selected.length}</span> selected</span>
            <Button variant="destructive" size="compact" onClick={() => setDeactivate(true)}>Deactivate…</Button>
          </div>
        )}
        <DeactivateUserDialog
          open={deactivate}
          onOpenChange={setDeactivate}
          userName="Thomas Hayes"
          username="thayes"
          email="t.hayes@enterprise.internal"
          openTickets={1}
          reassignOptions={reassignOptions}
          onConfirm={() => setDeactivate(false)}
        />
      </SectionWrapper>

      <SectionWrapper eyebrow="13" title="Create user">
        <UserForm
          mode="create"
          departments={departments}
          passwordStrength={{
            level: 4,
            label: "Very strong (84/100)",
            rules: [
              { id: "len", label: "12+ characters", met: true },
              { id: "case", label: "Mixed case", met: true },
              { id: "num", label: "Numeric", met: true },
              { id: "sym", label: "Symbol", met: false },
            ],
          }}
          errors={{ email: "Email is required." }}
          statusText="Draft auto-saved to local memory"
          onSubmit={() => undefined}
          onCancel={() => undefined}
          onSaveAndAddAnother={() => undefined}
          aside={
            <AccessScopeSummary
              role="ADMIN"
              rows={[
                { label: "User directory governance", value: "FULL [CRUD]", tone: "accent" },
                { label: "Incident queue dispatch", value: "FULL [OVERRIDE]", tone: "accent" },
                { label: "Security & audit logs", value: "READ / EXPORT", tone: "accent" },
                { label: "Direct database mutation", value: "RESTRICTED", tone: "critical" },
              ]}
              note="Role updates take effect on next token generation (≤ 15m)."
            />
          }
        />
      </SectionWrapper>

      <SectionWrapper eyebrow="14" title="Edit user">
        <UserForm
          mode="edit"
          federated
          currentRole="AGENT_L2"
          departments={departments}
          defaultValues={{ fullName: "Sarah Chen", username: "schen", email: "s.chen@enterprise.internal", role: "AGENT_L2", department: "netops", jobTitle: "Senior Network Escalation Specialist", extension: "ext. 8104", location: "SYD Datacenter 2B" }}
          statusText="Last modified by Marcus Vance on 2025-05-10 14:12 UTC"
          onSubmit={() => undefined}
          onCancel={() => undefined}
          aside={
            <Card flush>
              <CardHeader title="Danger zone" meta={<span className="text-destructive">IRREVERSIBLE</span>} />
              <CardBody className="flex flex-col gap-3">
                <p className="rounded-md bg-notice-danger-bg p-3 text-body-sm text-notice-danger-fg">
                  Deactivating Sarah Chen revokes console sessions, invalidates OAuth refresh tokens and removes her from automated assignment queues.
                </p>
                <Switch checked={mfa} onCheckedChange={setMfa} label="Enforce MFA" description="Require TOTP or FIDO2 at each sign-in." />
                <Button variant="secondary" className="border-destructive/40 text-destructive hover:bg-notice-danger-bg" onClick={() => setDeactivate(true)}>
                  Deactivate account…
                </Button>
              </CardBody>
            </Card>
          }
        />
      </SectionWrapper>

      <SectionWrapper eyebrow="15" title="User detail">
        <UserDetailView
          profile={sarahProfile}
          capabilities={sarahCaps}
          workload={sarahWorkload}
          slaMetrics={sarahSla}
          velocity={sarahVelocity}
          securityEvents={sarahSecurity}
        />
        <div className="grid gap-3 md:grid-cols-3">
          <UserDetailView status="loading" capabilities={[]} workload={[]} slaMetrics={[]} securityEvents={[]} />
          <UserDetailView status="not-found" capabilities={[]} workload={[]} slaMetrics={[]} securityEvents={[]} />
          <UserDetailView status="error" onRetry={() => undefined} capabilities={[]} workload={[]} slaMetrics={[]} securityEvents={[]} />
        </div>
      </SectionWrapper>

      <SectionWrapper eyebrow="16" title="Role management">
        <RoleGrid roles={roleCards} />
        <Card>
          <p className="mb-3 text-headline-sm">Role distribution <span className="mono-data text-muted-foreground">· 148 total</span></p>
          <SegmentedBar
            label="Role distribution"
            segments={[
              { id: "a", label: "Admin", value: 2, tone: "primary" },
              { id: "l2", label: "L2 agent", value: 6, tone: "accent" },
              { id: "l1", label: "L1 agent", value: 28, tone: "slate" },
              { id: "r", label: "Requester", value: 112, tone: "muted" },
            ]}
          />
        </Card>
        <RoleGrid roles={[]} status="loading" />
      </SectionWrapper>

      <SectionWrapper eyebrow="17" title="Category management" actions={<StateToggle value={catState} onChange={setCatState} />}>
        <div className="grid gap-3 xl:grid-cols-[1fr_22rem]">
          <CategoryTable
            categories={categoryRows}
            status={catState}
            selectedId={selectedCat}
            onSelect={(c) => setSelectedCat(c.id)}
            onRetry={() => setCatState("default")}
            summary="Showing 6 of 6 categories · Taxonomy depth: 2 tiers"
            emptyAction={<Button size="compact" leadingIcon={Add01Icon}>Create category</Button>}
          />
          <CategoryForm
            queues={queueOptions}
            priorities={priorityOptions}
            codeStatus="available"
            defaultValues={{ name: "Cloud & Virtualization", code: "CLOUD-INFRA", description: "AWS/GCP instances, Kubernetes pods and virtualization hosts.", defaultQueue: "l2", defaultPriority: "P2", requireAssetTag: true, suggestRunbook: true }}
            onSubmit={() => undefined}
            onCancel={() => undefined}
          />
        </div>
      </SectionWrapper>
    </>
  );
}

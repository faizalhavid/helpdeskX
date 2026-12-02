"use client";

import { useState } from "react";
import { Download01Icon, RefreshIcon, HistoryIcon, ArrowLeft01Icon, SearchRemoveIcon } from "@hugeicons/core-free-icons";
import { LifecycleTrail } from "@/components/features/incident/lifecycle-trail";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StatePanel } from "@/components/ui/state-panel";
import { Toast } from "@/components/ui/toast";
import { Badge } from "@/components/ui/badge";
import { SectionWrapper } from "@/components/layout/page-container";
import { categories } from "./mock-data";

function Cell({ n, title, tag, children }: { n: string; title: string; tag: string; children: React.ReactNode }) {
  return (
    <Card flush>
      <CardHeader title={<><span className="mono-data text-muted-foreground">{n}</span> {title}</>} meta={<Badge mono>{tag}</Badge>} />
      <CardBody className="flex flex-col gap-3">{children}</CardBody>
    </Card>
  );
}

/** The ten core states from the Stitch “UX States & Edge Cases Matrix”. */
export function UxStatesSection() {
  const [destructive, setDestructive] = useState(false);
  const [title, setTitle] = useState("Core");

  return (
    <SectionWrapper
      eyebrow="10"
      title="UX states & edge cases"
      description="Ten core operational states from the Stitch matrix, all driven by props."
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <Cell n="01" title="Data table loading & hydration" tag="Async sync">
          <StatePanel kind="loading" loadingLabel="Synchronizing live incident telemetry…" footer="Target schema: sys_incident_queue · ETR ~120ms" />
        </Cell>

        <Cell n="02" title="Empty incident queue" tag="SLA in compliance">
          <StatePanel
            kind="empty"
            actions={
              <>
                <Button leadingIcon={RefreshIcon}>Refresh queue</Button>
                <Button variant="secondary" leadingIcon={HistoryIcon}>View resolved history</Button>
              </>
            }
            footer="0 unassigned tickets"
          />
        </Cell>

        <Cell n="03" title="Search filter zero results" tag="Query null state">
          <StatePanel
            kind="no-results"
            icon={SearchRemoveIcon}
            title="No incidents matching query"
            description={<>No indexed incident matches <span className="mono-data">ticket_id: INC-9999</span> in the current scope.</>}
            details={
              <ul className="list-disc space-y-1 pl-4">
                <li>Check the ticket ID format (e.g. <span className="mono-data">INC-0000</span>)</li>
                <li>Clear the partition and date filters to search the cold archive</li>
                <li>Verify cluster synchronization status</li>
              </ul>
            }
            actions={<Button variant="secondary" size="compact" leadingIcon={HistoryIcon}>Query historical log store</Button>}
            footer="Scanned 14,208 records"
          />
        </Cell>

        <Cell n="04" title="Inline form validation errors" tag="3 blocking errors">
          <Field label="Incident title" hint={`${title.length} / 10 min chars`} error={title.length < 10 ? "Title is required (min 10 characters)." : undefined}>
            {(c) => <Input {...c} value={title} onChange={(e) => setTitle(e.target.value)} />}
          </Field>
          <Field label="Root category" error="Select a category before dispatch.">
            {(c) => <Select {...c} options={categories} placeholder="Select category…" />}
          </Field>
          <FileDropzone
            files={[{ name: "patch_update_installer.exe", sizeLabel: "4.2 MB", error: "File type .exe is not allowed (accepted: .log, .txt, .png, .json)." }]}
            onFilesSelected={() => undefined}
            onRemove={() => undefined}
            hint="Accepted: .log .txt .png .json"
          />
          <p className="mono-data flex justify-between text-muted-foreground">
            Schema validation: strict-rfc6902 <span className="text-destructive">Dispatch disabled</span>
          </p>
        </Cell>

        <Cell n="05" title="Gateway sync interruption (503)" tag="Failover triggered">
          <StatePanel
            kind="error"
            title="Incident gateway unavailable"
            description="Failed to synchronize with the incident gateway (HTTP 503). Your draft is cached locally."
            actions={
              <>
                <Button variant="accent" leadingIcon={RefreshIcon}>Retry dispatch</Button>
                <Button variant="secondary" leadingIcon={Download01Icon}>Save draft offline</Button>
              </>
            }
            footer="Backoff: 4.8s · SocketTimeoutException"
          />
        </Cell>

        <Cell n="06" title="Incident committed & routed" tag="HTTP 201 created">
          <StatePanel
            kind="success"
            title="Incident successfully created · #INC-0051"
            description="Routed to the Tier-1 triage queue. Initial response SLA timer started (target 15m)."
            actions={
              <>
                <Button>View incident workspace</Button>
                <Button variant="ghost">+ Dispatch another</Button>
              </>
            }
            footer="TxID: 0x992B1"
          />
        </Cell>

        <Cell n="07" title="Lifecycle status transition toast" tag="Audit emitted">
          <Toast title="Transition acknowledged" time="Just now" onDismiss={() => undefined}>
            Ticket <span className="mono-data">#INC-0042</span> moved from <span className="mono-data">TRIAGE</span> to <span className="mono-data">IN_PROGRESS</span>.
          </Toast>
          <LifecycleTrail states={["NEW", "TRIAGE", "IN_PROGRESS", "RESOLVED"]} current="IN_PROGRESS" />
        </Cell>

        <Cell n="08" title="RBAC permission gate (403)" tag="Authorization barrier">
          <StatePanel
            kind="forbidden"
            title="403 Forbidden — insufficient RBAC privilege"
            description="Your role (Requester / Tier 0) is not authorized to open the Tier-2 escalated console."
            details={<>Required capability: <span className="mono-data text-destructive">ops.escalation:tier2_write</span></>}
            actions={
              <>
                <Button>Request temporary elevation</Button>
                <Button variant="secondary">Return to Tier 0 queue</Button>
              </>
            }
          />
        </Cell>

        <Cell n="09" title="Entity missing (404)" tag="Status 404">
          <StatePanel
            kind="not-found"
            title="Incident not found"
            description={<>Ticket <span className="mono-data">#INC-0892</span> could not be located. It may have been merged, unindexed or purged under the 90-day policy.</>}
            actions={
              <>
                <Button leadingIcon={ArrowLeft01Icon}>Return to queue</Button>
                <Button variant="secondary">Search cold audit log</Button>
              </>
            }
          />
        </Cell>

        <Cell n="10" title="Destructive action barrier" tag="Irreversible">
          <Alert tone="warning" title="High-impact administrative operation">
            Deactivating the category “Database / Replication Failure” reassigns <span className="mono-data">3 active incidents</span> to the fallback queue.
          </Alert>
          <Button variant="destructive" onClick={() => setDestructive(true)}>Deactivate category…</Button>
          <ConfirmDialog
            open={destructive}
            onOpenChange={setDestructive}
            title="Deactivate category"
            description="This routing taxonomy change immediately affects classification automation and active incidents."
            impact={<>Downstream impact: <span className="mono-data">3 active incidents</span> will be unassigned and rerouted.</>}
            acknowledgement="I understand this action is irreversible and cascades to operational reporting logs."
            confirmLabel="Confirm permanent deactivation"
            onConfirm={() => setDestructive(false)}
          />
        </Cell>
      </div>
    </SectionWrapper>
  );
}

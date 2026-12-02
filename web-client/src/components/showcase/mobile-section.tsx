"use client";

import { useState } from "react";
import {
  Add01Icon,
  Alert02Icon,
  Analytics01Icon,
  DashboardSquare01Icon,
  Search01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import {
  AgentQueueList,
  ClaimNextButton,
  QueueSummaryTiles,
} from "@/components/features/mobile/agent-queue-card";
import { MobileCreateIncident } from "@/components/features/mobile/mobile-create-incident";
import { AgentWorkspaceMobile, RequesterIncidentDetail } from "@/components/features/mobile/mobile-incident-detail";
import { RequesterIncidentList } from "@/components/features/mobile/requester-incident-card";
import {
  BottomNav,
  MobileFrame,
  MobileHeader,
  MobileSubHeader,
  type BottomNavItem,
} from "@/components/layout/mobile-shell";
import { SectionWrapper } from "@/components/layout/page-container";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import type { AttachedFile } from "@/components/ui/file-dropzone";
import type { ViewStatus } from "@/components/ui/view-status";
import {
  agentLog,
  agentQueue,
  mobileDomains,
  mobileThread,
  requesterIncidents,
} from "./mock-data-extra";

const NAV: BottomNavItem[] = [
  { id: "incidents", label: "Incidents", icon: Alert02Icon },
  { id: "queue", label: "Queue", icon: DashboardSquare01Icon },
  { id: "create", label: "Create", icon: Add01Icon, primary: true },
  { id: "services", label: "Services", icon: Analytics01Icon },
  { id: "profile", label: "Profile", icon: UserIcon },
];

const STATES: ViewStatus[] = ["default", "loading", "empty", "error"];

function Phone({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure className="flex flex-col items-center gap-2">
      <figcaption className="mono-data text-label-sm uppercase text-muted-foreground">{label}</figcaption>
      {children}
    </figure>
  );
}

/** 390px phone frames for the Stitch mobile screens. Sections scroll horizontally on small viewports. */
export function MobileSection() {
  const [listState, setListState] = useState<ViewStatus>("default");
  const [queueState, setQueueState] = useState<ViewStatus>("default");
  const [filter, setFilter] = useState("all");
  const [qFilter, setQFilter] = useState("all");
  const [reply, setReply] = useState("");
  const [note, setNote] = useState("");
  const [wsTab, setWsTab] = useState("feed");
  const [sheet, setSheet] = useState(false);
  const [files, setFiles] = useState<AttachedFile[]>([{ name: "outlook_crash.log", sizeLabel: "2.4 MB" }]);
  const [nav, setNav] = useState("incidents");

  return (
    <SectionWrapper
      eyebrow="18"
      title="Mobile (390px)"
      description="Phone frames with bottom navigation, ≥44px touch targets and safe-area padding."
      actions={
        <div role="group" aria-label="List state" className="flex gap-1">
          {STATES.map((s) => (
            <Button
              key={s}
              size="compact"
              variant={listState === s ? "primary" : "secondary"}
              onClick={() => { setListState(s); setQueueState(s); }}
            >
              {s}
            </Button>
          ))}
        </div>
      }
    >
      <div className="scrollbar-none -mx-4 flex flex-wrap justify-center gap-6 overflow-x-auto px-4 pb-2">
        <Phone label="Requester · incident list">
          <MobileFrame
            framed
            header={<MobileHeader subtitle="Incidents Hub" scopeLabel="L2 Ops" />}
            footer={<BottomNav items={NAV} activeId={nav} onSelect={setNav} />}
          >
            <div className="flex flex-col gap-3 p-4">
              <div className="flex items-baseline justify-between">
                <h1 className="text-headline-xl">My incidents</h1>
                <span className="mono-data text-accent">3 ACTIVE</span>
              </div>
              <Input aria-label="Search incidents" className="h-11" leadingIcon={Search01Icon} placeholder="Search key, symptom or owner…" />
              <Tabs
                aria-label="Incident filters"
                variant="chips"
                value={filter}
                onValueChange={setFilter}
                items={[
                  { value: "all", label: "All", count: 4 },
                  { value: "action", label: "Action needed", count: 1, urgent: true },
                  { value: "open", label: "Open", count: 2 },
                  { value: "resolved", label: "Resolved" },
                ]}
              />
              <RequesterIncidentList
                incidents={requesterIncidents}
                status={listState}
                onRetry={() => setListState("default")}
                onReport={() => undefined}
              />
              <Button variant="primary" size="base" className="min-h-12 self-end shadow-overlay" leadingIcon={Add01Icon}>
                Report issue
              </Button>
            </div>
          </MobileFrame>
        </Phone>

        <Phone label="Requester · incident detail">
          <MobileFrame
            framed
            header={<MobileSubHeader title="Incident details" subtitle="Triage & resolution" onBack={() => undefined} />}
          >
            <RequesterIncidentDetail
              header={{ ticketNumber: "INC-0043", priority: "HIGH", status: "IN_PROGRESS", title: "Unable to access corporate email via Outlook desktop client" }}
              slaLine={{ created: "Created today, 12:20 UTC", target: "Target response: 4h", remaining: "2h 15m left" }}
              description={{
                text: "Application hangs at the “Loading Profile” splash screen after the macOS Sonoma 14.5 security update. Webmail works normally.",
                tags: ["macOS Sonoma", "Auth loop", "M3 Pro Max"],
                attachment: { name: "outlook_dump.log", size: "2.4MB" }}
              }
              assignee={{ name: "Marcus Reed", role: "L1 Senior Triage · IT Ops" }}
              thread={mobileThread}
              reply={reply}
              onReplyChange={setReply}
              onSend={() => setReply("")}
              actions={<Button variant="secondary" size="base" className="min-h-11">Confirm resolution</Button>}
            />
          </MobileFrame>
        </Phone>

        <Phone label="Agent · incident queue">
          <MobileFrame
            framed
            header={<MobileHeader subtitle="Queue Stream" scopeLabel="L2 Ops" />}
            footer={<BottomNav items={NAV} activeId="queue" />}
          >
            <div className="relative flex flex-col gap-3 p-4">
              <QueueSummaryTiles summary={{ active: 42, assigned: 7, critical: 6 }} />
              <Input aria-label="Filter queue" className="h-11" leadingIcon={Search01Icon} placeholder="Filter INC-XXXX or symptom…" />
              <Tabs
                aria-label="Queue filters"
                variant="chips"
                value={qFilter}
                onValueChange={setQFilter}
                items={[
                  { value: "all", label: "All active", count: 42 },
                  { value: "un", label: "Unassigned", count: 8, urgent: true },
                  { value: "me", label: "Assigned to me", count: 7 },
                ]}
              />
              <AgentQueueList
                incidents={agentQueue}
                status={queueState}
                onRetry={() => setQueueState("default")}
                onRefresh={() => setQueueState("default")}
                onSelect={() => setSheet(true)}
              />
              <div className="sticky bottom-3 self-end">
                <ClaimNextButton count={1} />
              </div>
            </div>
          </MobileFrame>
        </Phone>

        <Phone label="Agent · workspace">
          <MobileFrame framed header={<MobileSubHeader title="Incident details" subtitle="Triage & resolution" onBack={() => undefined} />}>
            <AgentWorkspaceMobile
              header={{ ticketNumber: "INC-0042", priority: "CRITICAL", status: "IN_PROGRESS", title: "Core switch stack offline in Building B - MDF" }}
              sla={{ text: "SLA breach risk: 27m remaining", clock: "00:27:14" }}
              alertLabel="Infrastructure alert"
              facts={[
                { label: "Impact", value: "142 nodes", tone: "critical" },
                { label: "Asset", value: "SW-CORE-B-01" },
                { label: "Reporter", value: "J. Vance" },
              ]}
              tabs={[
                { value: "feed", label: "Feed & notes" },
                { value: "diag", label: "Diagnostics" },
                { value: "comms", label: "Requester comms" },
              ]}
              tab={wsTab}
              onTabChange={setWsTab}
              note={note}
              onNoteChange={setNote}
              snippets={["Ping check", "Cable TDR", "Escalation"]}
              onSnippet={(s) => setNote((n) => `${n}${n ? "\n" : ""}# ${s}`)}
              onPostNote={() => setNote("")}
              log={agentLog}
            />
          </MobileFrame>
        </Phone>

        <Phone label="Create incident">
          <MobileFrame
            framed
            header={<MobileSubHeader title="Report IT issue" subtitle="INC-DRAFT-9812" onBack={() => undefined} />}
          >
            <MobileCreateIncident
              steps={[{ id: "1", label: "Triage intake" }, { id: "2", label: "Routing" }, { id: "3", label: "Dispatch" }]}
              activeStep={0}
              domains={mobileDomains}
              files={files}
              onFilesSelected={(f) => setFiles((p) => [...p, ...f.map((x) => ({ name: x.name, sizeLabel: `${(x.size / 1048576).toFixed(1)} MB` }))])}
              onRemoveFile={(i) => setFiles((p) => p.filter((_, j) => j !== i))}
              errors={{ summary: "Summary is required (min 10 characters)." }}
              onSubmit={() => undefined}
              onCancel={() => undefined}
            />
          </MobileFrame>
        </Phone>
      </div>

      <BottomSheet
        open={sheet}
        onOpenChange={setSheet}
        title="INC-0046 · Quick actions"
        description="Core auth service flapping"
        footer={
          <>
            <Button size="base" className="min-h-11" variant="accent">Claim L1</Button>
            <Button size="base" className="min-h-11" variant="secondary">Open workspace</Button>
          </>
        }
      >
        <p className="p-4 text-body-md text-muted-foreground">Mobile action sheet. Actions are ≥44px and sit above the safe-area inset.</p>
      </BottomSheet>
    </SectionWrapper>
  );
}

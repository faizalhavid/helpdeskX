"use client";

import { useState } from "react";
import {
  ArrowUp01Icon,
  Attachment01Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Message01Icon,
  SentIcon,
  UserAdd01Icon,
  Download01Icon,
  ArrowDown01Icon,
} from "@hugeicons/core-free-icons";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { StatePanel } from "@/components/ui/state-panel";
import { IncidentPriorityBadge, IncidentStatusBadge } from "@/components/features/incident/incident-status-badge";
import type { IncidentPriorityValue, IncidentStatusValue } from "@/components/features/incident/types";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ Types */

export interface MobileIncidentHeader {
  ticketNumber: string;
  priority: IncidentPriorityValue;
  status: IncidentStatusValue;
  title: string;
}

export interface SlaBanner {
  /** Banner text, e.g. “SLA Breach Risk: 27m remaining”. */
  text: string;
  /** Countdown, e.g. `00:27:14`. */
  clock: string;
}

export type ThreadMessage =
  | { id: string; kind: "system"; text: string }
  | { id: string; kind: "mine"; text: string; time: string; deliveryLabel?: string }
  | { id: string; kind: "agent"; author: string; time: string; text: string; callout?: { title: string; body: string } };

/* -------------------------------------------------------- Requester detail */

export interface RequesterDetailProps {
  header?: MobileIncidentHeader;
  status?: "default" | "loading" | "error" | "not-found";
  slaLine?: { created: string; target: string; remaining: string };
  description?: { text: string; tags: string[]; attachment?: { name: string; size: string } };
  assignee?: { name: string; role: string };
  thread: ThreadMessage[];
  /** Controlled reply composer. */
  reply: string;
  onReplyChange: (value: string) => void;
  onSend: () => void;
  sending?: boolean;
  onAttach?: () => void;
  onCall?: () => void;
  onMessage?: () => void;
  onRetry?: () => void;
  /** Requester actions menu body (confirm resolution, cancel…). */
  actions?: React.ReactNode;
}

export function RequesterIncidentDetail({
  header,
  status = "default",
  slaLine,
  description,
  assignee,
  thread,
  reply,
  onReplyChange,
  onSend,
  sending,
  onAttach,
  onCall,
  onMessage,
  onRetry,
  actions,
}: RequesterDetailProps) {
  const [descOpen, setDescOpen] = useState(true);
  const [actionsOpen, setActionsOpen] = useState(false);

  if (status === "loading" || (!header && status === "default")) {
    return <div className="flex flex-col gap-3 p-4" aria-busy>{[16, 28, 20, 32].map((h, i) => <Skeleton key={i} style={{ height: h * 4 }} className="w-full" />)}</div>;
  }
  if (status === "error") {
    return <div className="p-4"><StatePanel kind="error" actions={onRetry && <Button variant="secondary" size="base" onClick={onRetry}>Retry</Button>} /></div>;
  }
  if (status === "not-found" || !header) {
    return <div className="p-4"><StatePanel kind="not-found" /></div>;
  }

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <span className="mono-data font-medium">#{header.ticketNumber}</span>
            <IncidentStatusBadge status={header.status} />
          </span>
          <IncidentPriorityBadge priority={header.priority} display="both" />
        </div>

        {slaLine && (
          <div className="flex items-center justify-between gap-3 rounded-lg bg-muted/60 p-3">
            <div>
              <p className="text-body-sm text-muted-foreground">{slaLine.created}</p>
              <p className="text-headline-sm">{slaLine.target}</p>
            </div>
            <div className="rounded-md bg-card px-2.5 py-1.5 text-center">
              <p className="mono-data font-medium text-accent">{slaLine.remaining}</p>
              <p className="text-label-sm text-muted-foreground">SLA window</p>
            </div>
          </div>
        )}

        {description && (
          <Card flush>
            <button
              type="button"
              aria-expanded={descOpen}
              onClick={() => setDescOpen((o) => !o)}
              className="flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/30"
            >
              <span className="text-label-md font-medium uppercase text-accent">Issue description</span>
              <Icon icon={descOpen ? ArrowUp01Icon : ArrowDown01Icon} size={16} className="text-muted-foreground" />
            </button>
            {descOpen && (
              <div className="flex flex-col gap-2 px-3 pb-3">
                <h2 className="text-headline-md">{header.title}</h2>
                <p className="text-body-md text-muted-foreground">{description.text}</p>
                <div className="flex flex-wrap gap-1.5">
                  {description.tags.map((t) => <Badge key={t} tone="accent" className="normal-case">{t}</Badge>)}
                </div>
                {description.attachment && (
                  <div className="flex items-center justify-between gap-2 rounded-md bg-muted/60 px-2.5 py-2">
                    <span className="mono-data truncate">{description.attachment.name} <span className="text-muted-foreground">{description.attachment.size}</span></span>
                    <IconButton icon={Download01Icon} label="Download attachment" size="lg" />
                  </div>
                )}
              </div>
            )}
          </Card>
        )}

        {assignee && (
          <div className="flex items-center gap-3 rounded-lg bg-primary p-3 text-primary-foreground">
            <Avatar name={assignee.name} tone="soft" presence="online" />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-body-md font-medium">{assignee.name}</p>
              <p className="truncate text-body-sm text-primary-foreground/70">{assignee.role}</p>
            </div>
            <IconButton icon={Call02Icon} label="Call agent" size="lg" className="bg-primary-hover text-primary-foreground hover:bg-primary-hover/80" onClick={onCall} />
            <IconButton icon={Message01Icon} label="Message agent" size="lg" className="bg-primary-hover text-primary-foreground hover:bg-primary-hover/80" onClick={onMessage} />
          </div>
        )}

        <div className="flex items-center gap-3 text-label-sm uppercase text-muted-foreground" role="separator">
          <span className="h-px flex-1 bg-border" />Activity timeline<span className="h-px flex-1 bg-border" />
        </div>

        <ol className="flex flex-col gap-3">
          {thread.map((m) =>
            m.kind === "system" ? (
              <li key={m.id} className="self-center rounded-md bg-muted px-3 py-1 text-center text-body-sm text-muted-foreground">{m.text}</li>
            ) : m.kind === "mine" ? (
              <li key={m.id} className="flex max-w-[85%] flex-col items-end gap-1 self-end">
                <p className="rounded-lg rounded-br-sm bg-accent-soft p-3 text-body-md">{m.text}</p>
                <span className="mono-data text-muted-foreground">{m.time}{m.deliveryLabel ? ` · ${m.deliveryLabel}` : ""}</span>
              </li>
            ) : (
              <li key={m.id} className="flex max-w-[92%] items-start gap-2">
                <Avatar name={m.author} size="sm" />
                <div className="min-w-0">
                  <div className="rounded-lg rounded-tl-sm border border-border bg-card p-3">
                    <p className="flex items-baseline justify-between gap-2"><span className="text-body-md font-medium">{m.author}</span><span className="mono-data text-muted-foreground">{m.time}</span></p>
                    <p className="text-body-md">{m.text}</p>
                    {m.callout && (
                      <div className="mt-2 rounded-md bg-accent-soft p-2.5 text-body-sm">
                        <p className="font-medium text-accent">{m.callout.title}</p>
                        <p>{m.callout.body}</p>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ),
          )}
        </ol>

        {actions && (
          <Card flush>
            <button
              type="button"
              aria-expanded={actionsOpen}
              onClick={() => setActionsOpen((o) => !o)}
              className="flex min-h-11 w-full items-center justify-between px-3 text-left text-headline-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/30"
            >
              Requester actions
              <Icon icon={actionsOpen ? ArrowUp01Icon : ArrowDown01Icon} size={16} className="text-muted-foreground" />
            </button>
            {actionsOpen && <div className="flex flex-col gap-2 border-t border-border p-3">{actions}</div>}
          </Card>
        )}
      </div>

      <form
        className="pb-safe sticky bottom-0 flex items-center gap-2 border-t border-border bg-card p-3"
        onSubmit={(e) => { e.preventDefault(); onSend(); }}
      >
        <IconButton icon={Attachment01Icon} label="Attach file" variant="secondary" size="lg" onClick={onAttach} />
        <Input aria-label="Reply to IT support" className="h-11" placeholder="Reply to IT support…" value={reply} onChange={(e) => onReplyChange(e.target.value)} />
        <Button type="submit" size="base" className="min-h-11" trailingIcon={SentIcon} loading={sending} disabled={!reply.trim()}>
          Send
        </Button>
      </form>
    </div>
  );
}

/* ---------------------------------------------------------- Agent workspace */

export interface AgentWorkspaceTab { value: string; label: string }

export interface AgentLogEntry {
  id: string;
  title: string;
  time: string;
  body: React.ReactNode;
  tone?: "default" | "critical";
  actorRole?: string;
}

export interface AgentWorkspaceProps {
  header?: MobileIncidentHeader;
  status?: "default" | "loading" | "error" | "not-found";
  sla?: SlaBanner;
  alertLabel?: string;
  facts?: { label: string; value: React.ReactNode; tone?: "critical" }[];
  tabs: AgentWorkspaceTab[];
  tab: string;
  onTabChange: (tab: string) => void;
  note: string;
  onNoteChange: (v: string) => void;
  snippets?: string[];
  onSnippet?: (snippet: string) => void;
  onPostNote: () => void;
  posting?: boolean;
  log: AgentLogEntry[];
  onReassign?: () => void;
  onEscalate?: () => void;
  onResolve?: () => void;
  onRetry?: () => void;
}

export function AgentWorkspaceMobile({
  header,
  status = "default",
  sla,
  alertLabel,
  facts,
  tabs,
  tab,
  onTabChange,
  note,
  onNoteChange,
  snippets,
  onSnippet,
  onPostNote,
  posting,
  log,
  onReassign,
  onEscalate,
  onResolve,
  onRetry,
}: AgentWorkspaceProps) {
  if (status === "loading" || (!header && status === "default")) {
    return <div className="flex flex-col gap-3 p-4" aria-busy>{[10, 28, 14, 40].map((h, i) => <Skeleton key={i} style={{ height: h * 4 }} className="w-full" />)}</div>;
  }
  if (status === "error") return <div className="p-4"><StatePanel kind="error" actions={onRetry && <Button variant="secondary" size="base" onClick={onRetry}>Retry</Button>} /></div>;
  if (status === "not-found" || !header) return <div className="p-4"><StatePanel kind="not-found" /></div>;

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-border bg-card px-4 py-2">
        <span className="flex items-center gap-2">
          <span className="mono-data font-medium">#{header.ticketNumber}</span>
          <IncidentPriorityBadge priority={header.priority} display="both" />
        </span>
        <IncidentStatusBadge status={header.status} />
      </div>
      {sla && (
        <div role="alert" className="flex items-center justify-between gap-2 bg-destructive px-4 py-2.5 text-destructive-foreground">
          <span className="text-body-md font-medium">{sla.text}</span>
          <span className="mono-data rounded-md bg-black/15 px-2 py-0.5">{sla.clock}</span>
        </div>
      )}
      <div className="flex flex-col gap-3 p-4">
        <Card>
          {alertLabel && <p className="text-label-sm uppercase text-muted-foreground">{alertLabel}</p>}
          <h1 className="text-headline-lg">{header.title}</h1>
          {facts && (
            <dl className="mt-3 grid grid-cols-3 gap-2 rounded-md bg-muted/60 p-2.5">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-body-sm text-muted-foreground">{f.label}</dt>
                  <dd className={cn("mono-data font-medium", f.tone === "critical" && "text-destructive")}>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Card>

        <div className="grid grid-cols-3 gap-2">
          <Button variant="secondary" size="base" className="min-h-11" leadingIcon={UserAdd01Icon} onClick={onReassign}>Reassign</Button>
          <Button variant="secondary" size="base" className="min-h-11" leadingIcon={ArrowUp01Icon} onClick={onEscalate}>Escalate L2</Button>
          <Button variant="accent" size="base" className="min-h-11" leadingIcon={CheckmarkCircle02Icon} onClick={onResolve}>Resolve</Button>
        </div>

        <Tabs aria-label="Workspace sections" variant="chips" items={tabs} value={tab} onValueChange={onTabChange} />

        <Card className="flex flex-col gap-3">
          <p className="flex items-center justify-between text-label-md font-medium uppercase text-accent">
            Internal tech note <span className="font-normal normal-case text-muted-foreground">Visible only to IT staff</span>
          </p>
          <Textarea aria-label="Internal technical note" mono rows={3} placeholder="Record diagnostic steps or field observation…" value={note} onChange={(e) => onNoteChange(e.target.value)} />
          {snippets && (
            <div className="scrollbar-none -mx-1 flex gap-1.5 overflow-x-auto px-1">
              {snippets.map((s) => (
                <Button key={s} variant="secondary" size="base" className="min-h-11 shrink-0" onClick={() => onSnippet?.(s)}>+ {s}</Button>
              ))}
            </div>
          )}
          <Button className="min-h-11 self-end" trailingIcon={SentIcon} loading={posting} disabled={!note.trim()} onClick={onPostNote}>Post note</Button>
        </Card>

        <div className="flex items-center justify-between text-label-sm uppercase text-muted-foreground">
          <span>Audit & activity log</span><span className="normal-case">Live polling</span>
        </div>
        <ul className="flex flex-col gap-2">
          {log.map((l) => (
            <li key={l.id}>
              <Card className="flex flex-col gap-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className={cn("text-body-md font-medium", l.tone === "critical" && "mono-data text-destructive")}>
                    {l.title}
                    {l.actorRole && <Badge className="ml-2 normal-case">{l.actorRole}</Badge>}
                  </p>
                  <time className="mono-data text-muted-foreground">{l.time}</time>
                </div>
                <div className="text-body-md text-muted-foreground">{l.body}</div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

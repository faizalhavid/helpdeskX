"use client";

import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export interface AssignableAgent {
  id: string;
  name: string;
  role: string;
  /** Open ticket count, shown as workload. */
  openTickets: number;
  online?: boolean;
}

export interface AssignIncidentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ticketNumber: string;
  agents: AssignableAgent[];
  /** Preselect an agent (e.g. current assignee). */
  defaultAgentId?: string;
  submitting?: boolean;
  /** Agent list loading / failure states. */
  agentsStatus?: "default" | "loading" | "error";
  onAssign: (payload: { agentId: string; note: string }) => void;
}

/** Assign / reassign modal: radio list of agents + optional handoff note. */
export function AssignIncidentDialog({
  open,
  onOpenChange,
  ticketNumber,
  agents,
  defaultAgentId,
  submitting,
  agentsStatus = "default",
  onAssign,
}: AssignIncidentDialogProps) {
  const [agentId, setAgentId] = useState(defaultAgentId ?? "");
  const [note, setNote] = useState("");

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={`Assign incident`}
      meta={ticketNumber}
      description="Choose the agent who will own this incident."
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={submitting}>
            Cancel
          </Button>
          <Button
            variant="primary"
            loading={submitting}
            disabled={!agentId}
            onClick={() => onAssign({ agentId, note })}
          >
            Assign
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        {agentsStatus === "loading" && (
          <p className="text-body-md text-muted-foreground" role="status">
            Loading agents…
          </p>
        )}
        {agentsStatus === "error" && (
          <p className="text-body-md text-destructive" role="alert">
            Couldn’t load agents. Try again.
          </p>
        )}
        {agentsStatus === "default" && (
          <fieldset className="flex flex-col gap-1">
            <legend className="mb-1 text-label-md font-medium">Agent</legend>
            {agents.map((a) => {
              const checked = a.id === agentId;
              return (
                <label
                  key={a.id}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2 transition-colors",
                    "focus-within:ring-2 focus-within:ring-ring/30",
                    checked
                      ? "border-accent bg-accent-soft"
                      : "border-border hover:bg-row-hover",
                  )}
                >
                  <input
                    type="radio"
                    name="assign-agent"
                    value={a.id}
                    checked={checked}
                    onChange={() => setAgentId(a.id)}
                    className="size-4 accent-accent"
                  />
                  <Avatar name={a.name} presence={a.online ? "online" : "offline"} />
                  <span className="flex min-w-0 flex-1 flex-col leading-tight">
                    <span className="text-body-md font-medium">{a.name}</span>
                    <span className="text-body-sm text-muted-foreground">{a.role}</span>
                  </span>
                  <span className="mono-data text-muted-foreground">
                    {a.openTickets} open
                  </span>
                </label>
              );
            })}
          </fieldset>
        )}

        <Field label="Handoff note" hint="Optional">
          {(c) => (
            <Textarea
              {...c}
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Context for the next owner…"
            />
          )}
        </Field>
      </div>
    </Dialog>
  );
}

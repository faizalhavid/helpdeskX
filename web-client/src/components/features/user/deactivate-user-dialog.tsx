"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Field } from "@/components/ui/field";
import { Select, type SelectOption } from "@/components/ui/select";

export interface DeactivateUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
  username: string;
  email: string;
  /** Open incidents that will be reassigned. 0 hides the reassign select. */
  openTickets: number;
  /** Agents that can receive the tickets. */
  reassignOptions: SelectOption[];
  loading?: boolean;
  onConfirm: (payload: { reassignTo: string }) => void;
}

/** Deactivate-account confirmation with ticket reassignment. */
export function DeactivateUserDialog({
  open,
  onOpenChange,
  userName,
  username,
  email,
  openTickets,
  reassignOptions,
  loading,
  onConfirm,
}: DeactivateUserDialogProps) {
  const [reassignTo, setReassignTo] = useState(reassignOptions[0]?.value ?? "");
  const needsTarget = openTickets > 0;
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Deactivate user account"
      description={
        <>
          Deactivate <strong className="text-foreground">{userName}</strong> (@{username} —{" "}
          <span className="mono-data">{email}</span>)?
        </>
      }
      impact={
        <>
          Deactivating immediately revokes all active SSO sessions, locks credential access
          {needsTarget && (
            <>
              {" "}and reassigns <strong>{openTickets} active ticket{openTickets === 1 ? "" : "s"}</strong> to the triage pool
            </>
          )}
          .
        </>
      }
      confirmLabel="Confirm deactivation"
      loading={loading}
      onConfirm={() => onConfirm({ reassignTo })}
    >
      {needsTarget && (
        <Field label={`Reassign ${openTickets} open incident${openTickets === 1 ? "" : "s"} to`}>
          {(c) => (
            <Select {...c} options={reassignOptions} value={reassignTo} onChange={(e) => setReassignTo(e.target.value)} />
          )}
        </Field>
      )}
    </ConfirmDialog>
  );
}

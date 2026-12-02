"use client";

import { useState } from "react";
import { Alert02Icon } from "@hugeicons/core-free-icons";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { Dialog } from "./dialog";
import { Icon } from "./icon";

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** Main explanation. */
  description: React.ReactNode;
  /** Impact summary block (e.g. “3 active incidents impacted”). */
  impact?: React.ReactNode;
  /** Extra form content (e.g. a reassign-to select). */
  children?: React.ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  /** `danger` = red confirm for irreversible actions. */
  tone?: "danger" | "primary";
  /**
   * When set, the confirm button stays disabled until the user ticks a
   * checkbox with this text (destructive-action barrier).
   */
  acknowledgement?: string;
  loading?: boolean;
  ticketNumber?: string;
  onConfirm: () => void;
}

/** Destructive-action confirmation, per UX matrix state 10. */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  impact,
  children,
  confirmLabel,
  cancelLabel = "Cancel",
  tone = "danger",
  acknowledgement,
  loading,
  ticketNumber,
  onConfirm,
}: ConfirmDialogProps) {
  const [acked, setAcked] = useState(false);
  const blocked = Boolean(acknowledgement) && !acked;

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) setAcked(false);
        onOpenChange(o);
      }}
      size="sm"
      title={
        <span className="flex items-center gap-2">
          {tone === "danger" && <Icon icon={Alert02Icon} size={16} className="text-destructive" />}
          {title}
        </span>
      }
      meta={ticketNumber}
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button
            variant={tone === "danger" ? "destructive" : "primary"}
            loading={loading}
            disabled={blocked}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <p className="text-body-md text-muted-foreground">{description}</p>
        {impact && (
          <div className="rounded-md border border-notice-warning-border bg-notice-warning-bg p-3 text-body-sm text-notice-warning-fg">
            {impact}
          </div>
        )}
        {children}
        {acknowledgement && (
          <Checkbox checked={acked} onChange={(e) => setAcked(e.target.checked)} label={acknowledgement} />
        )}
      </div>
    </Dialog>
  );
}

import { Alert02Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Select, type SelectOption } from "@/components/ui/select";
import { Icon } from "@/components/ui/icon";

export interface EscalateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ticketNumber: string;
  reasons: SelectOption[];
  /** Chosen reason value (controlled). */
  reason: string;
  onReasonChange: (value: string) => void;
  submitting?: boolean;
  onConfirm: () => void;
}

/** Tier-2 escalation confirmation modal. */
export function EscalateDialog({
  open,
  onOpenChange,
  ticketNumber,
  reasons,
  reason,
  onReasonChange,
  submitting,
  onConfirm,
}: EscalateDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size="sm"
      title={
        <span className="flex items-center gap-2">
          <Icon icon={Alert02Icon} size={16} className="text-destructive" />
          Confirm Tier 2 escalation
        </span>
      }
      meta={ticketNumber}
      description="Escalating transfers ownership to Network Engineering and triggers priority on-call paging."
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={submitting}>
            Cancel
          </Button>
          <Button variant="destructive" loading={submitting} disabled={!reason} onClick={onConfirm}>
            Escalate ticket
          </Button>
        </>
      }
    >
      <Field label="Escalation justification">
        {(c) => (
          <Select
            {...c}
            options={reasons}
            placeholder="Select a reason"
            value={reason}
            onChange={(e) => onReasonChange(e.target.value)}
          />
        )}
      </Field>
    </Dialog>
  );
}

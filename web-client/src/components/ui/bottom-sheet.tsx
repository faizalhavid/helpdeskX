"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

export interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** `bottom` slides up (mobile actions); `left` is the nav drawer; `right` is a detail slide-over (tablet). */
  side?: "bottom" | "left" | "right";
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

const sideClass = {
  bottom:
    "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-xl border-t data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full",
  left: "inset-y-0 left-0 w-72 max-w-[85vw] border-r data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full",
  right:
    "inset-y-0 right-0 w-[26rem] max-w-[92vw] border-l data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
} as const;

/**
 * Edge-anchored overlay on Base UI Dialog. One primitive covers the mobile
 * action sheet, the tablet nav drawer and the tablet detail slide-over.
 */
export function BottomSheet({
  open,
  onOpenChange,
  title,
  description,
  side = "bottom",
  footer,
  children,
  className,
}: BottomSheetProps) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-overlay/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <BaseDialog.Popup
          className={cn(
            "fixed z-50 flex flex-col border-border bg-popover text-popover-foreground shadow-overlay",
            "transition-transform duration-200 focus-visible:outline-none",
            sideClass[side],
            className,
          )}
        >
          <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
            <div className="min-w-0">
              <BaseDialog.Title className="text-headline-md">{title}</BaseDialog.Title>
              {description && (
                <BaseDialog.Description className="text-body-sm text-muted-foreground">
                  {description}
                </BaseDialog.Description>
              )}
            </div>
            <BaseDialog.Close
              aria-label="Close"
              className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            >
              <Icon icon={Cancel01Icon} size={16} />
            </BaseDialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
          {footer && <div className="pb-safe flex flex-col gap-2 border-t border-border p-3">{footer}</div>}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

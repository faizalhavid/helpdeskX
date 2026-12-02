"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Right-aligned meta next to the title (e.g. a ticket key). */
  meta?: React.ReactNode;
  /** Footer actions; typically a cancel + confirm `Button` pair. */
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  children?: React.ReactNode;
  className?: string;
}

const sizes = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl" } as const;

/**
 * Modal built on Base UI Dialog (focus trap, Esc, scroll lock, aria wiring).
 * L2 surface: white, hairline border, discrete overlay shadow, 8px radius.
 */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  meta,
  footer,
  size = "md",
  children,
  className,
}: DialogProps) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-overlay/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <BaseDialog.Popup
          className={cn(
            "fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2",
            "rounded-xl border border-border bg-popover text-popover-foreground shadow-overlay",
            "transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
            "focus-visible:outline-none",
            sizes[size],
            className,
          )}
        >
          <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-3.5">
            <div className="min-w-0">
              <BaseDialog.Title className="text-headline-md">{title}</BaseDialog.Title>
              {description && (
                <BaseDialog.Description className="mt-0.5 text-body-md text-muted-foreground">
                  {description}
                </BaseDialog.Description>
              )}
            </div>
            <div className="flex items-center gap-2">
              {meta && <span className="mono-data text-muted-foreground">{meta}</span>}
              <BaseDialog.Close
                aria-label="Close"
                className="rounded-md p-1 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
              >
                <Icon icon={Cancel01Icon} size={16} />
              </BaseDialog.Close>
            </div>
          </div>
          {children && <div className="px-5 py-4">{children}</div>}
          {footer && (
            <div className="flex items-center justify-end gap-2 border-t border-border px-5 py-3">
              {footer}
            </div>
          )}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

import { useId } from "react";
import { Alert02Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

export interface FieldProps {
  label: string;
  /** Small right-aligned hint, e.g. "REQUIRED" or a counter. */
  hint?: React.ReactNode;
  /** Helper text shown under the control when there is no error. */
  description?: React.ReactNode;
  /** Error message; renders destructive styling and an icon. */
  error?: string;
  className?: string;
  /**
   * Render-prop receiving ids/aria wiring to spread on the control, so the
   * label and messages are always associated with the input.
   */
  children: (control: {
    id: string;
    "aria-invalid": boolean | undefined;
    "aria-describedby": string | undefined;
  }) => React.ReactNode;
}

/** Label + control + helper/error wrapper for form controls. */
export function Field({
  label,
  hint,
  description,
  error,
  className,
  children,
}: FieldProps) {
  const id = useId();
  const messageId = `${id}-msg`;
  const hasMessage = Boolean(error || description);

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className={cn(
            "text-label-md font-medium",
            error ? "text-destructive" : "text-foreground",
          )}
        >
          {label}
        </label>
        {hint && (
          <span className="mono-data text-label-sm uppercase text-muted-foreground">
            {hint}
          </span>
        )}
      </div>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": hasMessage ? messageId : undefined,
      })}
      {hasMessage && (
        <p
          id={messageId}
          className={cn(
            "flex items-center gap-1 text-body-sm",
            error ? "text-destructive" : "text-muted-foreground",
          )}
        >
          {error && <Icon icon={Alert02Icon} size={12} />}
          {error ?? description}
        </p>
      )}
    </div>
  );
}

/** Shared control chrome so Input / Textarea / Select look identical. */
export const controlClasses = cn(
  "w-full rounded-md border border-input bg-card px-3 text-body-md text-foreground",
  "placeholder:text-muted-foreground transition-colors",
  "focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/15",
  "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/15",
  "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60",
);

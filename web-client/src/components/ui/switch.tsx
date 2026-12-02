import { cn } from "@/lib/utils";

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "role" | "children"> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: React.ReactNode;
  description?: React.ReactNode;
}

/** Rectangular toggle (no pill track). Pass `aria-label` when there is no `label`. */
export function Switch({
  checked,
  onCheckedChange,
  label,
  description,
  disabled,
  className,
  ...props
}: SwitchProps) {
  const control = (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-md border transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "border-accent bg-accent" : "border-input bg-muted",
        !label && className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "size-3.5 rounded-sm bg-card transition-transform",
          checked ? "translate-x-[1.125rem]" : "translate-x-0.5",
        )}
      />
    </button>
  );
  if (!label) return control;
  return (
    <label className={cn("flex items-start gap-3", className)}>
      {control}
      <span className="flex flex-col">
        <span className="text-body-md font-medium">{label}</span>
        {description && <span className="text-body-sm text-muted-foreground">{description}</span>}
      </span>
    </label>
  );
}

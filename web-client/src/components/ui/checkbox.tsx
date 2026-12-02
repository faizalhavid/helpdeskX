import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Inline label text. Omit for table-row checkboxes and pass `aria-label`. */
  label?: React.ReactNode;
}

/** Square (2px radius) checkbox with muted-teal fill, per the design system. */
export function Checkbox({ label, className, ...props }: CheckboxProps) {
  const box = (
    <input
      type="checkbox"
      className={cn(
        "size-4 shrink-0 cursor-pointer appearance-none rounded-sm border border-input bg-card transition-colors",
        "checked:border-accent checked:bg-accent",
        "checked:bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2016%27%3E%3Cpath%20d=%27M3.5%208.5l3%203%206-6.5%27%20fill=%27none%27%20stroke=%27white%27%20stroke-width=%272%27/%3E%3C/svg%3E')]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
  if (!label) return box;
  return (
    <label className="inline-flex items-center gap-2 text-body-md text-foreground">
      {box}
      {label}
    </label>
  );
}

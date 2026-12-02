import { cn } from "@/lib/utils";

export interface StepperStep {
  id: string;
  label: string;
}

export interface StepperProps {
  steps: StepperStep[];
  /** Zero-based index of the current step. */
  activeIndex: number;
  className?: string;
}

/** Compact horizontal step indicator (e.g. Triage Intake → Routing → Dispatch). */
export function Stepper({ steps, activeIndex, className }: StepperProps) {
  return (
    <ol aria-label="Progress" className={cn("flex items-center gap-2", className)}>
      {steps.map((s, i) => {
        const done = i < activeIndex;
        const active = i === activeIndex;
        return (
          <li
            key={s.id}
            aria-current={active ? "step" : undefined}
            className={cn("flex items-center gap-2", i < steps.length - 1 && "flex-1")}
          >
            <span
              className={cn(
                "mono-data flex size-6 shrink-0 items-center justify-center rounded-md text-label-sm font-medium",
                done || active ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground",
              )}
            >
              {i + 1}
            </span>
            <span
              className={cn(
                "whitespace-nowrap text-body-sm",
                active ? "font-medium text-foreground" : "text-muted-foreground",
              )}
            >
              {s.label}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden className={cn("h-0.5 flex-1 rounded-sm", done ? "bg-accent" : "bg-border")} />
            )}
          </li>
        );
      })}
    </ol>
  );
}

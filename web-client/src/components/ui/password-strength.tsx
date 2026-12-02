import { cn } from "@/lib/utils";

export interface PasswordRule {
  id: string;
  label: string;
  met: boolean;
}

export interface PasswordStrengthProps {
  /** 0–4 filled segments. */
  level: 0 | 1 | 2 | 3 | 4;
  /** e.g. “Very Strong (84/100)”. */
  label: string;
  rules?: PasswordRule[];
  className?: string;
}

const tone = ["bg-muted", "bg-destructive", "bg-warning", "bg-accent/70", "bg-accent"] as const;

/**
 * Display-only strength meter. Scoring (zxcvbn, NIST rules…) is the caller's
 * job — it passes `level`, `label` and per-rule `met` flags.
 */
export function PasswordStrength({ level, label, rules, className }: PasswordStrengthProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between text-body-sm">
        <span className="text-muted-foreground">
          Strength: <span className="font-medium text-foreground">{label}</span>
        </span>
      </div>
      <div role="meter" aria-label="Password strength" aria-valuemin={0} aria-valuemax={4} aria-valuenow={level} className="flex gap-1">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={cn("h-1 flex-1 rounded-sm", n <= level ? tone[level] : "bg-muted")} />
        ))}
      </div>
      {rules && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {rules.map((r) => (
            <li key={r.id} className="flex items-center gap-1.5 text-body-sm text-muted-foreground">
              <span aria-hidden className={cn("size-1.5 rounded-full", r.met ? "bg-accent" : "bg-input")} />
              <span className={r.met ? "text-foreground" : undefined}>{r.label}</span>
              <span className="sr-only">{r.met ? "(met)" : "(not met)"}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

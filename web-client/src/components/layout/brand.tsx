import { cn } from "@/lib/utils";

export interface BrandProps {
  /** Second line under the wordmark. */
  subtitle?: string;
  className?: string;
}

/** HX monogram + wordmark. Flat slate square, no gradient. */
export function Brand({ subtitle = "IT Incident Mgmt", className }: BrandProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="flex size-8 items-center justify-center rounded-md bg-primary text-label-md font-bold text-primary-foreground"
      >
        HX
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-headline-sm">HelpdeskX</span>
        {subtitle && (
          <span className="text-label-sm text-muted-foreground">{subtitle}</span>
        )}
      </span>
    </div>
  );
}

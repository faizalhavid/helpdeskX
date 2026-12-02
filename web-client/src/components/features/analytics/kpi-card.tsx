import { ArrowDownRight01Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { KpiData, Tone } from "./analytics-data";

export const toneText: Record<Tone, string> = {
  default: "text-foreground",
  accent: "text-accent",
  critical: "text-destructive",
  muted: "text-muted-foreground",
};

/** Dense KPI tile: label + trend, big mono value, three-part footer breakdown. */
export function KpiCard({ kpi }: { kpi: KpiData }) {
  return (
    <Card className="flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-label-sm uppercase text-muted-foreground">{kpi.label}</h2>
        {kpi.delta && (
          <span className="mono-data inline-flex items-center gap-0.5 text-label-sm font-medium text-accent">
            <Icon
              icon={kpi.delta.direction === "up" ? ArrowUpRight01Icon : ArrowDownRight01Icon}
              size={14}
            />
            {kpi.delta.text}
          </span>
        )}
        {kpi.target && (
          <Badge tone="neutral" mono className="normal-case">
            {kpi.target}
          </Badge>
        )}
      </div>

      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="mono-data text-headline-xl font-bold">{kpi.value}</span>
        <span className={cn("text-label-sm", toneText[kpi.contextTone])}>{kpi.context}</span>
      </p>

      <ul className="flex flex-wrap items-center gap-x-2 gap-y-0.5 border-t border-border pt-2 text-label-sm">
        {kpi.footer.map((f, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && (
              <span aria-hidden className="text-muted-foreground">
                •
              </span>
            )}
            {f.tone === "muted" ? (
              <span className="text-muted-foreground">{f.value}</span>
            ) : (
              <span>
                {f.prefix}
                <span className={cn("mono-data font-medium", toneText[f.tone])}>{f.value}</span>
                {f.suffix}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}

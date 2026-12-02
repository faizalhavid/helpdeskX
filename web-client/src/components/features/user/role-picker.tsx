"use client";

import { InformationCircleIcon } from "@hugeicons/core-free-icons";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { KeyValueList, type KeyValueRow } from "@/components/ui/key-value";
import { OptionCard } from "@/components/ui/option-card";
import { cn } from "@/lib/utils";
import { ROLE_META, ROLE_ORDER, type UserRole } from "./types";

export interface RolePickerProps {
  /** Radio group name (unique per form). */
  name: string;
  value: UserRole;
  onChange: (role: UserRole) => void;
  /** Mark the role the user currently holds (edit mode). */
  currentRole?: UserRole;
  /** Restrict choices; defaults to all four tiers. */
  roles?: UserRole[];
  disabled?: boolean;
  className?: string;
}

/** Role selection as radio cards (Create / Edit User). */
export function RolePicker({
  name,
  value,
  onChange,
  currentRole,
  roles = ROLE_ORDER,
  disabled,
  className,
}: RolePickerProps) {
  return (
    <div role="radiogroup" aria-label="Role" className={cn("grid gap-2 sm:grid-cols-2", className)}>
      {roles.map((r) => {
        const m = ROLE_META[r];
        return (
          <OptionCard
            key={r}
            name={name}
            value={r}
            checked={value === r}
            onSelect={(v) => onChange(v as UserRole)}
            title={m.label}
            tag={currentRole === r ? "Current role" : `Tier ${m.tier}`}
            tagTone={currentRole === r ? "accent" : r === "ADMIN" && value === r ? "dark" : "neutral"}
            description={m.summary}
            meta={m.capabilityTag}
            disabled={disabled}
          />
        );
      })}
    </div>
  );
}

export interface AccessScopeSummaryProps {
  role: UserRole;
  /** Entitlement rows computed by the caller for the chosen role. */
  rows: KeyValueRow[];
  /** Footnote, e.g. propagation delay. */
  note?: string;
}

/** Side summary of the entitlements implied by the selected role. */
export function AccessScopeSummary({ role, rows, note }: AccessScopeSummaryProps) {
  return (
    <Card flush>
      <CardHeader title="Access scope summary" meta={<Badge tone="dark">{ROLE_META[role].label}</Badge>} />
      <CardBody className="flex flex-col gap-3">
        <KeyValueList rows={rows} inset />
        {note && (
          <p className="flex items-start gap-1.5 text-body-sm text-muted-foreground">
            <Icon icon={InformationCircleIcon} size={14} className="mt-0.5" />
            {note}
          </p>
        )}
      </CardBody>
    </Card>
  );
}

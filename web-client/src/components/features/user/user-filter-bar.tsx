"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { Select, type SelectOption } from "@/components/ui/select";
import { ROLE_META, ROLE_ORDER } from "./types";

export interface UserFilters {
  keyword: string;
  role: string; // "all" | UserRole
  state: string; // "all" | UserActiveState
  department: string; // "all" | department id
}

export const EMPTY_USER_FILTERS: UserFilters = { keyword: "", role: "all", state: "all", department: "all" };

export interface UserFilterBarProps {
  value: UserFilters;
  onChange: (next: UserFilters) => void;
  departments: SelectOption[];
  disabled?: boolean;
}

const roleOptions: SelectOption[] = [
  { value: "all", label: "All roles" },
  ...ROLE_ORDER.map((r) => ({ value: r, label: ROLE_META[r].label })),
];
const stateOptions: SelectOption[] = [
  { value: "all", label: "All statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "SUSPENDED", label: "Suspended" },
  { value: "INACTIVE", label: "Inactive" },
];

export function UserFilterBar({ value, onChange, departments, disabled }: UserFilterBarProps) {
  const set = (patch: Partial<UserFilters>) => onChange({ ...value, ...patch });
  const dirty = JSON.stringify(value) !== JSON.stringify(EMPTY_USER_FILTERS);
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3 lg:flex-row lg:items-center">
      <div className="flex-1">
        <Input
          aria-label="Filter users"
          placeholder="Filter by name, username, or email…"
          leadingIcon={Search01Icon}
          trailing={<Kbd>/</Kbd>}
          value={value.keyword}
          disabled={disabled}
          onChange={(e) => set({ keyword: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex">
        <Select aria-label="Role" options={roleOptions} value={value.role} disabled={disabled} onChange={(e) => set({ role: e.target.value })} />
        <Select aria-label="Status" options={stateOptions} value={value.state} disabled={disabled} onChange={(e) => set({ state: e.target.value })} />
        <Select
          aria-label="Department"
          options={[{ value: "all", label: "All departments" }, ...departments]}
          value={value.department}
          disabled={disabled}
          onChange={(e) => set({ department: e.target.value })}
        />
        <Button variant="ghost" size="compact" disabled={disabled || !dirty} onClick={() => onChange(EMPTY_USER_FILTERS)}>
          Reset
        </Button>
      </div>
    </div>
  );
}

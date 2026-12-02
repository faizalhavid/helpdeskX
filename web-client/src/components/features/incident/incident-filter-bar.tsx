"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { Select, type SelectOption } from "@/components/ui/select";
import {
  INCIDENT_PRIORITIES,
  INCIDENT_STATUSES,
  PRIORITY_LABEL,
  STATUS_LABEL,
} from "./types";

export interface IncidentFilters {
  keyword: string;
  status: string; // "all" | IncidentStatusValue
  priority: string; // "all" | IncidentPriorityValue
  category: string; // "all" | category id
  assignee: string; // "all" | "unassigned" | user id
}

export const EMPTY_INCIDENT_FILTERS: IncidentFilters = {
  keyword: "",
  status: "all",
  priority: "all",
  category: "all",
  assignee: "all",
};

export interface IncidentFilterBarProps {
  /** Controlled filter values. */
  value: IncidentFilters;
  onChange: (next: IncidentFilters) => void;
  categories: SelectOption[];
  assignees: SelectOption[];
  /** Extra summary text, e.g. "42 results". */
  summary?: string;
  disabled?: boolean;
}

const statusOptions: SelectOption[] = [
  { value: "all", label: "All statuses" },
  ...INCIDENT_STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] })),
];
const priorityOptions: SelectOption[] = [
  { value: "all", label: "All priorities" },
  ...INCIDENT_PRIORITIES.map((p) => ({ value: p, label: PRIORITY_LABEL[p] })),
];

/** Controlled filter strip; emits a complete filters object on every change. */
export function IncidentFilterBar({
  value,
  onChange,
  categories,
  assignees,
  summary,
  disabled,
}: IncidentFilterBarProps) {
  const set = (patch: Partial<IncidentFilters>) => onChange({ ...value, ...patch });
  const dirty = JSON.stringify(value) !== JSON.stringify(EMPTY_INCIDENT_FILTERS);

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3">
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <Input
            aria-label="Filter incidents"
            placeholder="Filter by INC-#, title, requester, or hostname…"
            leadingIcon={Search01Icon}
            trailing={<Kbd>/</Kbd>}
            value={value.keyword}
            disabled={disabled}
            onChange={(e) => set({ keyword: e.target.value })}
          />
        </div>
        <Button
          variant="ghost"
          size="compact"
          disabled={disabled || !dirty}
          onClick={() => onChange(EMPTY_INCIDENT_FILTERS)}
        >
          Reset
        </Button>
        {summary && (
          <span className="mono-data hidden text-muted-foreground sm:inline">
            {summary}
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <Select
          aria-label="Status"
          options={statusOptions}
          value={value.status}
          disabled={disabled}
          onChange={(e) => set({ status: e.target.value })}
        />
        <Select
          aria-label="Priority"
          options={priorityOptions}
          value={value.priority}
          disabled={disabled}
          onChange={(e) => set({ priority: e.target.value })}
        />
        <Select
          aria-label="Category"
          options={[{ value: "all", label: "All categories" }, ...categories]}
          value={value.category}
          disabled={disabled}
          onChange={(e) => set({ category: e.target.value })}
        />
        <Select
          aria-label="Assignee"
          options={[
            { value: "all", label: "All assignees" },
            { value: "unassigned", label: "Unassigned" },
            ...assignees,
          ]}
          value={value.assignee}
          disabled={disabled}
          onChange={(e) => set({ assignee: e.target.value })}
        />
      </div>
    </div>
  );
}

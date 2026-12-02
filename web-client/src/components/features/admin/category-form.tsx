"use client";

import { useState } from "react";
import { SaveIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, type SelectOption } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export interface CategoryFormValues {
  name: string;
  code: string;
  description: string;
  defaultQueue: string;
  defaultPriority: string;
  requireAssetTag: boolean;
  suggestRunbook: boolean;
  allowPriorityOverride: boolean;
}

export type CategoryFormErrors = Partial<Record<keyof CategoryFormValues, string>>;

export interface CategoryFormProps {
  mode?: "create" | "edit";
  defaultValues?: Partial<CategoryFormValues>;
  queues: SelectOption[];
  priorities: SelectOption[];
  errors?: CategoryFormErrors;
  /** Result of an async uniqueness check on `code`, computed by the caller. */
  codeStatus?: "idle" | "checking" | "available" | "taken";
  submitting?: boolean;
  onSubmit: (values: CategoryFormValues) => void;
  onCancel?: () => void;
}

const CODE_FORMAT = /^[A-Z]{3,8}(-[A-Z0-9]{2,8})?$/;

/** Create / edit category side panel. */
export function CategoryForm({
  mode = "create",
  defaultValues,
  queues,
  priorities,
  errors,
  codeStatus = "idle",
  submitting,
  onSubmit,
  onCancel,
}: CategoryFormProps) {
  const [v, setV] = useState<CategoryFormValues>({
    name: "",
    code: "",
    description: "",
    defaultQueue: "",
    defaultPriority: "",
    requireAssetTag: false,
    suggestRunbook: false,
    allowPriorityOverride: false,
    ...defaultValues,
  });
  const set = <K extends keyof CategoryFormValues>(k: K, val: CategoryFormValues[K]) =>
    setV((p) => ({ ...p, [k]: val }));

  const formatOk = v.code === "" || CODE_FORMAT.test(v.code);
  const codeError =
    errors?.code ?? (!formatOk ? "Use uppercase letters and an optional dash, e.g. CLOUD-INFRA." : undefined) ??
    (codeStatus === "taken" ? "This code is already in use." : undefined);
  const codeDescription =
    codeStatus === "available" && formatOk && v.code
      ? "Code is available."
      : codeStatus === "checking"
        ? "Checking availability…"
        : "Format: [A-Z]{3,8}";

  return (
    <Card flush>
      <CardHeader
        title={mode === "create" ? "Create incident category" : "Edit incident category"}
        meta={mode === "create" ? "NEW_NODE" : undefined}
      />
      <CardBody>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(v);
          }}
        >
          <p className="text-body-md text-muted-foreground">
            Categories enforce classification taxonomies and trigger automated triage queues.
          </p>
          <Field label="Category name" hint="Required" error={errors?.name}>
            {(c) => <Input {...c} value={v.name} onChange={(e) => set("name", e.target.value)} />}
          </Field>
          <Field label="Taxonomy code" hint="Required" description={codeDescription} error={codeError}>
            {(c) => (
              <Input
                {...c}
                mono
                value={v.code}
                onChange={(e) => set("code", e.target.value.toUpperCase())}
              />
            )}
          </Field>
          <Field label="Description & operational scope" error={errors?.description}>
            {(c) => <Textarea {...c} rows={3} value={v.description} onChange={(e) => set("description", e.target.value)} />}
          </Field>
          <Field label="Default assignment queue" error={errors?.defaultQueue}>
            {(c) => (
              <Select {...c} options={queues} placeholder="Select queue" value={v.defaultQueue} onChange={(e) => set("defaultQueue", e.target.value)} />
            )}
          </Field>
          <Field label="Default incident priority" error={errors?.defaultPriority}>
            {(c) => (
              <Select {...c} options={priorities} placeholder="Select priority" value={v.defaultPriority} onChange={(e) => set("defaultPriority", e.target.value)} />
            )}
          </Field>
          <div className="flex flex-col gap-2">
            <Checkbox label="Require hostname / asset tag on submission" checked={v.requireAssetTag} onChange={(e) => set("requireAssetTag", e.target.checked)} />
            <Checkbox label="Enable automated runbook suggestion" checked={v.suggestRunbook} onChange={(e) => set("suggestRunbook", e.target.checked)} />
            <Checkbox label="Allow requester to override priority" checked={v.allowPriorityOverride} onChange={(e) => set("allowPriorityOverride", e.target.checked)} />
          </div>
          <div className="flex justify-end gap-2">
            {onCancel && (
              <Button variant="secondary" onClick={onCancel} disabled={submitting}>
                Cancel
              </Button>
            )}
            <Button type="submit" leadingIcon={SaveIcon} loading={submitting} disabled={!formatOk || codeStatus === "taken"}>
              Save category
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
}

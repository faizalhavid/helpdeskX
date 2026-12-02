"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, type SelectOption } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  INCIDENT_PRIORITIES,
  PRIORITY_LABEL,
  type IncidentPriorityValue,
} from "./types";

export interface IncidentFormValues {
  title: string;
  description: string;
  categoryId: string;
  priority: IncidentPriorityValue;
}

export type IncidentFormErrors = Partial<Record<keyof IncidentFormValues, string>>;

export interface IncidentFormProps {
  /** Initial values; pass an existing incident to render the edit variant. */
  defaultValues?: Partial<IncidentFormValues>;
  categories: SelectOption[];
  /** Server/validation errors keyed by field (e.g. from zod / API). */
  errors?: IncidentFormErrors;
  submitting?: boolean;
  submitLabel?: string;
  onSubmit: (values: IncidentFormValues) => void;
  onCancel?: () => void;
  /** Form id so a Dialog footer button can submit it. */
  formId?: string;
  /** Hide the built-in action row (when used inside `IncidentFormDialog`). */
  hideActions?: boolean;
}

const priorityOptions: SelectOption[] = INCIDENT_PRIORITIES.map((p) => ({
  value: p,
  label: PRIORITY_LABEL[p],
}));

const MAX_DESC = 2000;

/**
 * Create / edit incident fields. Holds only ephemeral input state; validation
 * rules belong to the caller (RHF + zod later) and arrive through `errors`.
 */
export function IncidentForm({
  defaultValues,
  categories,
  errors,
  submitting,
  submitLabel = "Submit incident",
  onSubmit,
  onCancel,
  formId,
  hideActions,
}: IncidentFormProps) {
  const [values, setValues] = useState<IncidentFormValues>({
    title: defaultValues?.title ?? "",
    description: defaultValues?.description ?? "",
    categoryId: defaultValues?.categoryId ?? "",
    priority: defaultValues?.priority ?? "MEDIUM",
  });
  const set = <K extends keyof IncidentFormValues>(k: K, v: IncidentFormValues[K]) =>
    setValues((prev) => ({ ...prev, [k]: v }));

  return (
    <form
      id={formId}
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(values);
      }}
    >
      <Field label="Incident subject" hint="Required" error={errors?.title}>
        {(c) => (
          <Input
            {...c}
            value={values.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="e.g. Core switch stack offline in Building B"
          />
        )}
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Category"
          error={errors?.categoryId}
          description="Determines routing queue & SLA policy."
        >
          {(c) => (
            <Select
              {...c}
              options={categories}
              placeholder="Select category"
              value={values.categoryId}
              onChange={(e) => set("categoryId", e.target.value)}
            />
          )}
        </Field>
        <Field label="Priority" error={errors?.priority}>
          {(c) => (
            <Select
              {...c}
              options={priorityOptions}
              value={values.priority}
              onChange={(e) => set("priority", e.target.value as IncidentPriorityValue)}
            />
          )}
        </Field>
      </div>

      <Field
        label="Description"
        hint={`${values.description.length} / ${MAX_DESC}`}
        error={errors?.description}
      >
        {(c) => (
          <Textarea
            {...c}
            rows={5}
            maxLength={MAX_DESC}
            value={values.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="What happened, what is affected, and what have you tried?"
          />
        )}
      </Field>

      {!hideActions && (
        <div className="flex justify-end gap-2">
          {onCancel && (
            <Button variant="secondary" onClick={onCancel} disabled={submitting}>
              Cancel
            </Button>
          )}
          <Button type="submit" variant="accent" loading={submitting}>
            {submitLabel}
          </Button>
        </div>
      )}
    </form>
  );
}

export interface IncidentFormDialogProps
  extends Omit<IncidentFormProps, "formId" | "hideActions" | "onCancel"> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  /** Ticket key shown in the dialog header when editing. */
  ticketNumber?: string;
}

/** Create/Edit modal slice. Mount with a changing `key` to reset field state. */
export function IncidentFormDialog({
  open,
  onOpenChange,
  mode,
  ticketNumber,
  submitting,
  submitLabel,
  ...form
}: IncidentFormDialogProps) {
  const formId = "incident-form";
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size="lg"
      title={mode === "create" ? "Report an incident" : "Edit incident"}
      description={
        mode === "create"
          ? "Describe the issue. An agent will triage it shortly."
          : "Update the details of this incident."
      }
      meta={ticketNumber}
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" form={formId} variant="accent" loading={submitting}>
            {submitLabel ?? (mode === "create" ? "Submit incident" : "Save changes")}
          </Button>
        </>
      }
    >
      <IncidentForm {...form} formId={formId} hideActions submitting={submitting} />
    </Dialog>
  );
}

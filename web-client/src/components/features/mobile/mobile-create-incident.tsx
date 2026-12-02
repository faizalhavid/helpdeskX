"use client";

import { useState } from "react";
import { FlashIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileDropzone, type AttachedFile } from "@/components/ui/file-dropzone";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { OptionCard } from "@/components/ui/option-card";
import { Stepper, type StepperStep } from "@/components/ui/stepper";
import { Textarea } from "@/components/ui/textarea";
import { Alert } from "@/components/ui/alert";
import type { IncidentPriorityValue } from "@/components/features/incident/types";
import type { BadgeTone } from "@/components/ui/badge";

export interface DomainOption {
  value: string;
  label: string;
  hint: string;
  icon?: React.ComponentProps<typeof OptionCard>["icon"];
}

export interface MobileCreateIncidentValues {
  summary: string;
  domain: string;
  priority: IncidentPriorityValue;
  steps: string;
}

export type MobileCreateIncidentErrors = Partial<Record<keyof MobileCreateIncidentValues | "form", string>>;

export interface MobileCreateIncidentProps {
  steps: StepperStep[];
  activeStep?: number;
  domains: DomainOption[];
  defaultValues?: Partial<MobileCreateIncidentValues>;
  errors?: MobileCreateIncidentErrors;
  files: AttachedFile[];
  onFilesSelected: (files: File[]) => void;
  onRemoveFile: (index: number) => void;
  submitting?: boolean;
  /** Page-level failure (gateway 503) with retry; draft is kept by the caller. */
  submitError?: string;
  onSubmit: (values: MobileCreateIncidentValues) => void;
  onCancel?: () => void;
  maxSummary?: number;
}

const URGENCY: { value: IncidentPriorityValue; title: string; tag: string; tagTone: BadgeTone; hint: string }[] = [
  { value: "CRITICAL", title: "P1 Critical", tag: "15M RESPONSE", tagTone: "critical", hint: "Total business halt or client-facing production outage." },
  { value: "HIGH", title: "P2 High", tag: "1H RESPONSE", tagTone: "high", hint: "Core operations impaired with no functional workaround." },
  { value: "MEDIUM", title: "P3 Medium", tag: "4H RESPONSE", tagTone: "accent", hint: "Degraded performance or localized team inconvenience." },
  { value: "LOW", title: "P4 Low", tag: "NEXT DAY", tagTone: "low", hint: "Informational requests, minor cosmetic bugs, routine support." },
];

/**
 * Mobile create-incident form body. Pair it with `MobileFrame` + a header;
 * the sticky Cancel/Submit bar is part of this component so it stays above the keyboard.
 */
export function MobileCreateIncident({
  steps,
  activeStep = 0,
  domains,
  defaultValues,
  errors,
  files,
  onFilesSelected,
  onRemoveFile,
  submitting,
  submitError,
  onSubmit,
  onCancel,
  maxSummary = 80,
}: MobileCreateIncidentProps) {
  const [v, setV] = useState<MobileCreateIncidentValues>({
    summary: "",
    domain: "",
    priority: "MEDIUM",
    steps: "",
    ...defaultValues,
  });
  const set = <K extends keyof MobileCreateIncidentValues>(k: K, val: MobileCreateIncidentValues[K]) =>
    setV((p) => ({ ...p, [k]: val }));

  return (
    <form
      className="flex min-h-full flex-col"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(v);
      }}
    >
      <div className="flex flex-1 flex-col gap-3 p-4">
        <Stepper steps={steps} activeIndex={activeStep} className="rounded-lg bg-muted/60 p-2" />

        {submitError && <Alert tone="error" title="Dispatch failed">{submitError}</Alert>}

        <Card className="flex flex-col gap-2">
          <Field
            label="1. Incident summary"
            hint={`${v.summary.length} / ${maxSummary}`}
            description="Concise statement of the operational interruption."
            error={errors?.summary}
          >
            {(c) => (
              <Input
                {...c}
                className="h-11"
                maxLength={maxSummary}
                placeholder="e.g. Unable to access corporate email via Okta SSO"
                value={v.summary}
                onChange={(e) => set("summary", e.target.value)}
              />
            )}
          </Field>
        </Card>

        <Card className="flex flex-col gap-2">
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 flex w-full items-center justify-between text-label-md font-medium">
              2. System domain <span className="text-body-sm font-normal text-accent">Select primary</span>
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {domains.map((d) => (
                <OptionCard
                  key={d.value}
                  name="domain"
                  value={d.value}
                  checked={v.domain === d.value}
                  onSelect={(x) => set("domain", x)}
                  title={d.label}
                  description={d.hint}
                  icon={d.icon}
                  className="min-h-16"
                />
              ))}
            </div>
            {errors?.domain && <p className="text-body-sm text-destructive">{errors.domain}</p>}
          </fieldset>
        </Card>

        <Card className="flex flex-col gap-2">
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 flex w-full items-center justify-between text-label-md font-medium">
              3. Urgency & impact <span className="text-body-sm font-normal text-muted-foreground">SLA rules apply</span>
            </legend>
            {URGENCY.map((u) => (
              <OptionCard
                key={u.value}
                name="urgency"
                value={u.value}
                checked={v.priority === u.value}
                onSelect={(x) => set("priority", x as IncidentPriorityValue)}
                title={u.title}
                tag={u.tag}
                tagTone={u.tagTone}
                description={u.hint}
                className="min-h-14"
              />
            ))}
          </fieldset>
        </Card>

        <Card className="flex flex-col gap-2">
          <Field label="4. Reproduction steps & diagnostics" hint="Markdown ready" error={errors?.steps}>
            {(c) => (
              <Textarea
                {...c}
                mono
                rows={5}
                placeholder={"1. Navigated to single sign-on portal\n2. Entered enterprise credentials\n3. Encountered Error 502"}
                value={v.steps}
                onChange={(e) => set("steps", e.target.value)}
              />
            )}
          </Field>
        </Card>

        <Card className="flex flex-col gap-2">
          <p className="flex items-center justify-between text-label-md font-medium">
            5. Logs, crashes & evidence <span className="text-body-sm font-normal text-muted-foreground">Max 25MB</span>
          </p>
          <FileDropzone
            files={files}
            onFilesSelected={onFilesSelected}
            onRemove={onRemoveFile}
            accept=".png,.jpg,.jpeg,.log,.txt"
            prompt="Tap to attach logs or take photo"
            hint="Supports .PNG, .JPG, .LOG, .TXT"
          />
        </Card>

        <p className="rounded-lg bg-accent-soft p-3 text-body-sm text-muted-foreground">
          <span className="font-medium text-foreground">Automatic device context included.</span> Client IP, workstation OS build and ticket metadata
          are attached to speed up resolution.
        </p>
      </div>

      <div className="pb-safe sticky bottom-0 z-10 flex items-center gap-2 border-t border-border bg-card p-3">
        {onCancel && (
          <Button variant="secondary" size="base" className="min-h-11" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="accent" size="base" className="min-h-11 flex-1" leadingIcon={FlashIcon} loading={submitting}>
          Submit incident
        </Button>
      </div>
    </form>
  );
}

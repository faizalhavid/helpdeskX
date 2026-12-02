"use client";

import { useState } from "react";
import { Mail01Icon, SaveIcon, UserAdd01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordStrength, type PasswordStrengthProps } from "@/components/ui/password-strength";
import { Select, type SelectOption } from "@/components/ui/select";
import { RolePicker } from "./role-picker";
import type { UserRole } from "./types";

export interface UserFormValues {
  fullName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  department: string;
  jobTitle: string;
  extension: string;
  location: string;
  accountStatus: "ACTIVE" | "SUSPENDED";
  forcePasswordReset: boolean;
  sendOnboarding: boolean;
}

export type UserFormErrors = Partial<Record<keyof UserFormValues, string>>;

export interface UserFormProps {
  mode: "create" | "edit";
  defaultValues?: Partial<UserFormValues>;
  roles?: UserRole[];
  /** Back-compat: retained so existing callers can pass a role list as options. */
  departments: SelectOption[];
  /** Validation / server errors keyed by field. */
  errors?: UserFormErrors;
  /** Strength meter state for `password`, computed by the caller. */
  passwordStrength?: Pick<PasswordStrengthProps, "level" | "label" | "rules">;
  /** Edit mode: the user's current role gets a “Current role” tag. */
  currentRole?: UserRole;
  /** Edit mode: federated identity fields are read-only. */
  federated?: boolean;
  submitting?: boolean;
  /** Footer status text, e.g. “Draft auto-saved”. */
  statusText?: string;
  onSubmit: (values: UserFormValues) => void;
  onCancel?: () => void;
  onSaveAndAddAnother?: (values: UserFormValues) => void;
  onSendResetEmail?: () => void;
  /** Extra aside content (access summary, system properties, danger zone). */
  aside?: React.ReactNode;
}

const ACCOUNT_STATUS: SelectOption[] = [
  { value: "ACTIVE", label: "Active — Full Operational Access" },
  { value: "SUSPENDED", label: "Suspended — No Access" },
];

/**
 * Create / edit user. Local input state only; validation and submission are
 * the caller's. Responsive: one column on mobile, two sections side-by-side at `xl`.
 */
export function UserForm({
  mode,
  defaultValues,
  roles,
  departments,
  errors,
  passwordStrength,
  currentRole,
  federated,
  submitting,
  statusText,
  onSubmit,
  onCancel,
  onSaveAndAddAnother,
  onSendResetEmail,
  aside,
}: UserFormProps) {
  const [v, setV] = useState<UserFormValues>({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "REQUESTER",
    department: "",
    jobTitle: "",
    extension: "",
    location: "",
    accountStatus: "ACTIVE",
    forcePasswordReset: false,
    sendOnboarding: true,
    ...defaultValues,
  });
  const set = <K extends keyof UserFormValues>(k: K, val: UserFormValues[K]) =>
    setV((p) => ({ ...p, [k]: val }));
  const create = mode === "create";

  return (
    <form
      className="grid gap-4 xl:grid-cols-[1fr_20rem]"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(v);
      }}
    >
      <div className="flex min-w-0 flex-col gap-4">
        <Card flush>
          <CardHeader title="Account information" meta={create ? "SEC-LEVEL: STANDARD" : "CORE CREDENTIALS"} />
          <CardBody className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" hint="Required" error={errors?.fullName}>
              {(c) => <Input {...c} value={v.fullName} onChange={(e) => set("fullName", e.target.value)} />}
            </Field>
            <Field
              label="Username"
              hint={create ? "Required" : "Immutable"}
              description={create ? "POSIX format: first initial + last name." : "Cannot be changed after provisioning."}
              error={errors?.username}
            >
              {(c) => (
                <Input
                  {...c}
                  mono
                  disabled={!create}
                  value={v.username}
                  onChange={(e) => set("username", e.target.value)}
                />
              )}
            </Field>
            <Field
              label="Work email"
              hint={federated ? "Federated" : "Required"}
              description={federated ? "Matches the Okta UPN claim for SSO routing." : undefined}
              error={errors?.email}
              className="sm:col-span-2"
            >
              {(c) => (
                <Input
                  {...c}
                  type="email"
                  mono
                  leadingIcon={Mail01Icon}
                  disabled={federated}
                  value={v.email}
                  onChange={(e) => set("email", e.target.value)}
                />
              )}
            </Field>
            {!create && (
              <Field label="Account status" description="Controls console access, queue dispatch and API tokens.">
                {(c) => (
                  <Select
                    {...c}
                    options={ACCOUNT_STATUS}
                    value={v.accountStatus}
                    onChange={(e) => set("accountStatus", e.target.value as UserFormValues["accountStatus"])}
                  />
                )}
              </Field>
            )}
          </CardBody>
        </Card>

        {create && (
          <Card flush>
            <CardHeader title="Credentials" meta="TEMPORARY" />
            <CardBody className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Temporary credential" hint="Required" error={errors?.password}>
                  {(c) => (
                    <Input
                      {...c}
                      type="password"
                      autoComplete="new-password"
                      value={v.password}
                      onChange={(e) => set("password", e.target.value)}
                    />
                  )}
                </Field>
                <Field label="Confirm credential" hint="Required" error={errors?.confirmPassword}>
                  {(c) => (
                    <Input
                      {...c}
                      type="password"
                      autoComplete="new-password"
                      value={v.confirmPassword}
                      onChange={(e) => set("confirmPassword", e.target.value)}
                    />
                  )}
                </Field>
              </div>
              {passwordStrength && <PasswordStrength {...passwordStrength} />}
              <Checkbox
                label="Require password rotation on first login"
                checked={v.forcePasswordReset}
                onChange={(e) => set("forcePasswordReset", e.target.checked)}
              />
              <Checkbox
                label="Dispatch onboarding email (OTP seed, security-key registration, ITSM handbook)"
                checked={v.sendOnboarding}
                onChange={(e) => set("sendOnboarding", e.target.checked)}
              />
            </CardBody>
          </Card>
        )}

        <Card flush>
          <CardHeader title="Role & platform permissions" meta="RBAC ENFORCED" />
          <CardBody className="flex flex-col gap-2">
            <p className="text-body-md text-muted-foreground">
              Assign the profile aligned with operational duties. Least privilege applies.
            </p>
            <RolePicker
              name={`role-${mode}`}
              value={v.role}
              onChange={(r) => set("role", r)}
              currentRole={currentRole}
              roles={roles}
            />
            {errors?.role && <p className="text-body-sm text-destructive">{errors.role}</p>}
          </CardBody>
        </Card>

        <Card flush>
          <CardHeader title="Department & organizational details" meta="DISPATCH ROUTING" />
          <CardBody className="grid gap-4 sm:grid-cols-2">
            <Field label="Department" hint={create ? "Required" : undefined} error={errors?.department}>
              {(c) => (
                <Select
                  {...c}
                  options={departments}
                  placeholder="Select department"
                  value={v.department}
                  onChange={(e) => set("department", e.target.value)}
                />
              )}
            </Field>
            <Field label="Job title" error={errors?.jobTitle}>
              {(c) => <Input {...c} value={v.jobTitle} onChange={(e) => set("jobTitle", e.target.value)} />}
            </Field>
            <Field label="Direct extension" error={errors?.extension}>
              {(c) => <Input {...c} mono placeholder="ext. 0000" value={v.extension} onChange={(e) => set("extension", e.target.value)} />}
            </Field>
            <Field label="Desk / location" error={errors?.location}>
              {(c) => <Input {...c} value={v.location} onChange={(e) => set("location", e.target.value)} />}
            </Field>
          </CardBody>
        </Card>

        {!create && (
          <Card flush>
            <CardHeader title="Security & credential operations" meta="ACCESS LIFECYCLE" />
            <CardBody className="flex flex-col gap-3">
              <Checkbox
                label="Force password reset at next sign-in"
                checked={v.forcePasswordReset}
                onChange={(e) => set("forcePasswordReset", e.target.checked)}
              />
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="compact" leadingIcon={Mail01Icon} onClick={onSendResetEmail}>
                  Send password reset email
                </Button>
              </div>
            </CardBody>
          </Card>
        )}

        <div className="sticky bottom-0 z-10 -mx-1 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card p-3">
          <p className="flex items-center gap-1.5 text-body-sm text-muted-foreground">
            {statusText && (
              <>
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                {statusText}
              </>
            )}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {onCancel && (
              <Button variant="secondary" onClick={onCancel} disabled={submitting}>
                Cancel
              </Button>
            )}
            {create && onSaveAndAddAnother && (
              <Button variant="secondary" onClick={() => onSaveAndAddAnother(v)} disabled={submitting}>
                Save & add another
              </Button>
            )}
            <Button
              type="submit"
              variant={create ? "primary" : "accent"}
              leadingIcon={create ? UserAdd01Icon : SaveIcon}
              loading={submitting}
            >
              {create ? "Create user account" : "Save changes"}
            </Button>
          </div>
        </div>
      </div>

      {aside && <aside className="flex min-w-0 flex-col gap-4">{aside}</aside>}
    </form>
  );
}

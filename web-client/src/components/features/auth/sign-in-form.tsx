"use client";

import { useState } from "react";
import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  Building03Icon,
  FingerPrintIcon,
  MicrosoftIcon,
  ViewIcon,
  ViewOffIcon,
} from "@hugeicons/core-free-icons";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Dialog } from "@/components/ui/dialog";

export interface SignInValues {
  identity: string;
  password: string;
  remember: boolean;
}

export interface SignInFormProps {
  errorMessage?: string;
  onDismissError?: () => void;
  fieldErrors?: Partial<Record<"identity" | "password", string>>;
  submitting?: boolean;
  onSubmit: (values: SignInValues) => void;
  onSso?: () => void;
  onSecurityKey?: () => void;
  onForgotPassword?: () => void;
  systemStatus?: string;
  hotline?: string;
}
export function SignInForm({
  errorMessage,
  onDismissError,
  fieldErrors,
  submitting,
  onSubmit,
  onSso,
  onSecurityKey,
  onForgotPassword,
  systemStatus = "Operational",
  hotline = "ext. 4357 (HELP)",
}: SignInFormProps) {
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [showForgotPasswordDialog, setShowForgotPasswordDialog] = useState(false);

  return (
    <div className="flex w-full max-w-105 flex-col">
      <div className="mb-5">
        <h1 className="text-headline-lg">Sign In to Console</h1>
        <p className="mt-1 text-body-sm text-muted-foreground">
          Access incident queues, triage streams, and administrative controls.
        </p>
      </div>

      <Card className="flex flex-col gap-4 p-6">
        {errorMessage && (
          <Alert tone="error" title="Authentication notice" onDismiss={onDismissError}>
            {errorMessage}
          </Alert>
        )}

        <form
          noValidate
          className="flex flex-col gap-3.5"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit({ identity: identity.trim(), password, remember });
          }}
        >
          <Field
            label="Corporate identity (email or UPN)"
            hint="Required"
            error={fieldErrors?.identity}
          >
            {(c) => (
              <Input
                {...c}
                type="email"
                name="email"
                autoComplete="username"
                placeholder="you@company.com"
                value={identity}
                onChange={(e) => setIdentity(e.target.value)}
                trailing={<Icon icon={Building03Icon} size={16} />}
              />
            )}
          </Field>

          <Field
            label="Password"
            hint={
              <button
                type="button"
                onClick={() =>
                  onForgotPassword ? onForgotPassword() : setShowForgotPasswordDialog(true)
                }
                className="normal-case text-accent hover:underline"
              >
                Forgot password?
              </button>
            }
            error={fieldErrors?.password}
          >
            {(c) => (
              <Input
                {...c}
                name="password"
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter enterprise key or password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                trailing={
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    className="rounded-sm p-0.5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
                  >
                    <Icon icon={showPw ? ViewOffIcon : ViewIcon} size={16} />
                  </button>
                }
              />
            )}
          </Field>

          <Checkbox
            label="Remember this workstation for 30 days"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />

          <Button
            type="submit"
            size="base"
            className="mt-1"
            loading={submitting}
            trailingIcon={ArrowRight01Icon}
          >
            Sign in to HelpdeskX
          </Button>
        </form>

        <div className="flex items-center gap-3 text-label-sm uppercase text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or authenticate with
          <span className="h-px flex-1 bg-border" />
        </div>

        <div className="flex flex-col gap-2">
          <Button
            variant="secondary"
            size="base"
            onClick={onSso}
            disabled={submitting}
            leadingIcon={MicrosoftIcon}
          >
            Continue with Okta / Azure AD SSO
          </Button>
          <Button
            variant="secondary"
            size="base"
            onClick={onSecurityKey}
            disabled={submitting}
            leadingIcon={FingerPrintIcon}
            className="font-normal text-muted-foreground"
          >
            FIDO2 / Hardware security key
          </Button>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3.5 text-body-sm">
          <span className="mono-data flex items-center gap-1.5 font-medium text-accent">
            <span aria-hidden className="size-2 rounded-full bg-accent" />
            System status: {systemStatus}
          </span>
          <a
            href="#help"
            className="flex items-center gap-1 text-label-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact IT Desk
            <Icon icon={ArrowUpRight01Icon} size={12} />
          </a>
        </div>
      </Card>

      <p className="mt-4 text-center text-label-sm text-muted-foreground">
        Emergency dispatch hotline:{" "}
        <span className="mono-data font-medium text-foreground">{hotline}</span>
      </p>

      {/* Fallback when the parent doesn't own the flow (e.g. the showcase). */}
      {!onForgotPassword && (
        <Dialog
          open={showForgotPasswordDialog}
          onOpenChange={setShowForgotPasswordDialog}
          title="Forgot password?"
          description="Please contact your IT administrator to reset your password."
          size="sm"
        >
          <Field label="IT Desk email" hint="Required">
            {(c) => (
              <Input
                {...c}
                type="email"
                name="it-desk-email"
                autoComplete="email"
                placeholder="example@company.com"
              />
            )}
          </Field>
          <p className="mt-2 text-body-sm text-muted-foreground">
            If you do not have access to your IT Desk email, please call the emergency dispatch hotline at{" "}
            <span className="mono-data font-medium text-foreground">{hotline}</span>.
          </p>
          <div className="mt-4 flex justify-end">
            <Button variant="primary" onClick={() => setShowForgotPasswordDialog(false)}>
              Close
            </Button>
          </div>
        </Dialog>
      )}
    </div>
  );
}

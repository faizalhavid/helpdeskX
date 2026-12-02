"use client";

import { useState } from "react";
import { Mail01Icon } from "@hugeicons/core-free-icons";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ForgotPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Prefill, e.g. whatever was already typed in the sign-in form. */
  defaultEmail?: string;
  submitting?: boolean;
  /** True once the request was accepted; swaps the form for a confirmation. */
  sent?: boolean;
  /** Request-level failure (network, rate limit). */
  errorMessage?: string;
  onSubmit: (email: string) => void;
}

/** Password-reset request dialog. Emits `onSubmit`; owns only its input state. */
export function ForgotPasswordDialog({
  open,
  onOpenChange,
  defaultEmail = "",
  submitting,
  sent,
  errorMessage,
  onSubmit,
}: ForgotPasswordDialogProps) {
  const [email, setEmail] = useState(defaultEmail);
  const [fieldError, setFieldError] = useState<string>();

  function handleOpenChange(next: boolean) {
    // Block closing mid-request so the outcome isn't lost.
    if (!next && submitting) return;
    onOpenChange(next);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setFieldError("Enter a valid email address.");
      return;
    }
    setFieldError(undefined);
    onSubmit(value);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      size="sm"
      title="Reset your password"
      description={
        sent
          ? undefined
          : "Enter your corporate email and we'll send you a link to reset your password."
      }
      footer={
        sent ? (
          <Button size="base" onClick={() => onOpenChange(false)}>
            Back to sign in
          </Button>
        ) : (
          <>
            <Button
              variant="secondary"
              size="base"
              disabled={submitting}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" form="forgot-password-form" size="base" loading={submitting}>
              Send reset link
            </Button>
          </>
        )
      }
    >
      {sent ? (
        <Alert tone="success" title="Check your inbox">
          If an account exists for that address, a reset link is on its way. It can take a few
          minutes to arrive.
        </Alert>
      ) : (
        <form id="forgot-password-form" noValidate onSubmit={handleSubmit} className="flex flex-col gap-3">
          {errorMessage && (
            <Alert tone="error" title="Couldn't send the link">
              {errorMessage}
            </Alert>
          )}
          <Field label="Corporate email" error={fieldError}>
            {(c) => (
              <Input
                {...c}
                type="email"
                name="email"
                autoComplete="email"
                autoFocus
                placeholder="you@company.com"
                leadingIcon={Mail01Icon}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            )}
          </Field>
        </form>
      )}
    </Dialog>
  );
}

'use client';

import { Suspense, useState } from "react";
import { SignInForm, type SignInValues } from "@/components/features/auth/sign-in-form";
import { ForgotPasswordDialog } from "@/components/features/auth/forgot-password-dialog";
import { useForgotPassword, useLogin } from "@/hooks/use-auth";
import { useSearchParams } from "next/navigation";
import { LoginSchema } from "@/schema/auth-schema";


type FieldErrors = Partial<Record<"identity" | "password", string>>;

const REASON_MESSAGES: Record<string, string> = {
  expired: "Your session expired. Sign in again to continue.",
};

function LoginPageContent() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const reason = searchParams.get("reason");

  const { mutate: login, isPending, error, reset } = useLogin();
  const {
    mutate: requestReset,
    isPending: forgotPending,
    isSuccess: forgotSent,
    error: forgotError,
    reset: resetForgot,
  } = useForgotPassword();
  const [forgotOpen, setForgotOpen] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<string | undefined>(
    reason ? REASON_MESSAGES[reason] : undefined,
  );

  function handleSubmit(values: SignInValues) {
    const parsed = LoginSchema.safeParse(values);

    if(!parsed.success){  
      const flattened = parsed.error.flatten().fieldErrors;
      setFieldErrors({
          identity: flattened.identity?.[0],
          password: flattened.password?.[0],
      });
      return;
    }

    setFieldErrors({});
    setNotice(undefined);
    login({ ...values, next });
  }

  function handleForgotOpenChange(open: boolean) {
    setForgotOpen(open);
    if (!open) resetForgot();
  }
  return (
    <>
      <SignInForm
        submitting={isPending}
        fieldErrors={fieldErrors}
        errorMessage={error?.message ?? notice}
        onDismissError={() => {
          reset();
          setNotice(undefined);
        }}
        onSubmit={handleSubmit}
        onForgotPassword={() => setForgotOpen(true)}
      />
      <ForgotPasswordDialog
        open={forgotOpen}
        onOpenChange={handleForgotOpenChange}
        submitting={forgotPending}
        sent={forgotSent}
        errorMessage={forgotError?.message}
        onSubmit={(email) => requestReset(email)}
      />
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-full w-full items-center justify-center">
          Loading ...
        </div>
      }
    >
      <LoginPageContent />
    </Suspense>
  );
}

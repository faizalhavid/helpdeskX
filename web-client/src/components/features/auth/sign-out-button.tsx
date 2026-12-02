"use client";

import { Button, type ButtonProps } from "@/components/ui/button";
import { useLogout } from "@/hooks/use-auth";

/** Clears the session and returns to the sign-in screen. */
export function SignOutButton({ children = "Sign out", ...props }: ButtonProps) {
  const logout = useLogout();
  return (
    <Button {...props} onClick={logout}>
      {children}
    </Button>
  );
}

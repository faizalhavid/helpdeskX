import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "../services/auth-service";
import { AuthResponse } from "../types/auth";
import { useAuthStore } from "../lib/stores/auth-store";
import {
  LOGIN_PATH,
  clearSessionCookie,
  normalizePrivileges,
  safeRedirectPath,
  writeSessionCookie,
  type SessionClaims,
} from "../lib/session";
import { LoginPayload } from "@/schema/auth-schema";

export interface LoginVariables extends LoginPayload {
  remember?: boolean;
  next?: string | null;
}

function toClaims(user: AuthResponse["user"]): SessionClaims {
  const rawRole: unknown = user.role;
  if (rawRole && typeof rawRole === "object") {
    const r = rawRole as { role?: string; privileges?: unknown };
    return {
      role: r.role ?? "",
      privileges: normalizePrivileges([...(user.privileges ?? []), ...((r.privileges as unknown[]) ?? [])]),
    };
  }
  return { role: String(rawRole ?? ""), privileges: normalizePrivileges(user.privileges) };
}

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: ({ identity, password }: LoginVariables) => authService.login({ identity, password }),
    onSuccess: (response, { remember = false, next }) => {
      console.log(response);

      queryClient.clear();
      setAuth(response);
      writeSessionCookie(toClaims(response.user), remember);

      // replace: Back shouldn't return to the login form.
      router.replace(safeRedirectPath(next));
      router.refresh();
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (email: string) => authService.forgotPassword(email),
  });
}

/** Clears the token store, session cookie and query cache. Safe to call outside React. */
export function clearSession() {
  useAuthStore.getState().logout();
  clearSessionCookie();
}

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return () => {
    clearSession();
    queryClient.clear();
    router.replace(LOGIN_PATH);
    router.refresh();
  };
}

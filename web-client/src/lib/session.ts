import type { Privilege } from "@/types/auth";

export const SESSION_COOKIE = "hx_session";
export const LOGIN_PATH = "/auth/login";
export const DEFAULT_AUTHED_PATH = "/incidents";


const REMEMBER_MAX_AGE = 60 * 60 * 24 * 30;

export interface SessionClaims {
  role: string;

  privileges: string[];
}

/** Accepts privilege strings (`READ:USER`) or `Privilege` objects from the API. */
export function normalizePrivileges(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((p: string | Privilege) =>
      typeof p === "string" ? p : p && p.action && p.resource ? `${p.action}:${p.resource}` : "",
    )
    .filter(Boolean)
    .map((p) => p.toUpperCase());
}

export function encodeSession(claims: SessionClaims): string {
  return encodeURIComponent(JSON.stringify(claims));
}

/** Returns null for a missing or tampered/garbled cookie instead of throwing. */
export function decodeSession(value: string | undefined): SessionClaims | null {
  if (!value) return null;
  for (const candidate of [value, safeDecode(value)]) {
    try {
      const parsed = JSON.parse(candidate);
      if (parsed && typeof parsed.role === "string") {
        return { role: parsed.role, privileges: normalizePrivileges(parsed.privileges) };
      }
    } catch {
      // try next candidate
    }
  }
  return null;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function writeSessionCookie(claims: SessionClaims, remember: boolean) {
  const parts = [
    `${SESSION_COOKIE}=${encodeSession(claims)}`,
    "path=/",
    "SameSite=Lax",
  ];
  if (remember) parts.push(`max-age=${REMEMBER_MAX_AGE}`);
  if (location.protocol === "https:") parts.push("Secure");
  document.cookie = parts.join("; ");
}

export function clearSessionCookie() {
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
}

/** Only allow same-origin relative paths as post-login targets (prevents open redirects). */
export function safeRedirectPath(next: string | null | undefined): string {
  // Backslashes and control chars are normalized to `/` by browsers (`/\evil.com` == `//evil.com`).
  if (!next || !next.startsWith("/") || /[\\\u0000-\u001f]/.test(next)) {
    return DEFAULT_AUTHED_PATH;
  }
  // Resolve against a throwaway origin; anything that escapes it is off-site.
  const base = "http://hx.invalid";
  let url: URL;
  try {
    url = new URL(next, base);
  } catch {
    return DEFAULT_AUTHED_PATH;
  }
  if (url.origin !== base) return DEFAULT_AUTHED_PATH;
  if (url.pathname === "/auth" || url.pathname.startsWith("/auth/")) return DEFAULT_AUTHED_PATH;
  return `${url.pathname}${url.search}${url.hash}`;
}

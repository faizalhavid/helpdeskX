import { NextRequest, NextResponse } from "next/server";
import { ActionType } from "./types/auth";
import {
  DEFAULT_AUTHED_PATH,
  LOGIN_PATH,
  SESSION_COOKIE,
  decodeSession,
  type SessionClaims,
} from "./lib/session";

/**
 * Route → required privilege. `:param` segments match any single segment.
 * The most specific (longest) matching pattern wins, so `/users/create`
 * requires CREATE rather than the READ required by `/users`.
 */
const ROUTE_PRIVILEGES: Record<string, { action: ActionType; resource: string }> = {
  "/users": { action: ActionType.READ, resource: "USER" },
  "/users/create": { action: ActionType.CREATE, resource: "USER" },
  "/users/:id/edit": { action: ActionType.UPDATE, resource: "USER" },
  "/roles": { action: ActionType.READ, resource: "ROLE" },
  "/roles/create": { action: ActionType.CREATE, resource: "ROLE" },
  "/roles/:id/edit": { action: ActionType.UPDATE, resource: "ROLE" },
  "/privileges": { action: ActionType.READ, resource: "PRIVILEGE" },
  "/privileges/create": { action: ActionType.CREATE, resource: "PRIVILEGE" },
  "/privileges/:id/edit": { action: ActionType.UPDATE, resource: "PRIVILEGE" },
};

/** Exact public pages. Everything under `/auth` is public too (see isPublic). */
const PUBLIC_PATHS = new Set(["/register", "/forgot-password", "/reset-password", "/403", "/404", "/500"]);
/** Always reachable, regardless of session. */
const OPEN_PREFIXES = ["/design-system"];

const SUPER_ADMIN = "ROLE_SUPER_ADMIN";
const ADMIN = "ROLE_ADMIN";

/** Opt-in escape hatch for working on screens without a backend: set AUTH_BYPASS=true. */
const AUTH_BYPASS = process.env.AUTH_BYPASS === "true";

const compiledRoutes = Object.entries(ROUTE_PRIVILEGES)
  .map(([pattern, required]) => {
    const source = pattern
      .split("/")
      .map((seg) => (seg.startsWith(":") ? "[^/]+" : seg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")))
      .join("/");
    // Matches the route itself and anything nested beneath it.
    return { pattern, required, regex: new RegExp(`^${source}(?:/.*)?$`) };
  })
  .sort((a, b) => b.pattern.length - a.pattern.length);

function matchesPrefix(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function isPublic(pathname: string) {
  return PUBLIC_PATHS.has(pathname) || matchesPrefix(pathname, "/auth");
}

function canAccess(pathname: string, session: SessionClaims): boolean {
  if (session.role === SUPER_ADMIN) return true;

  if (matchesPrefix(pathname, "/admin") && session.role !== ADMIN) return false;

  const route = compiledRoutes.find((r) => r.regex.test(pathname));
  if (!route) return true;
  const key = `${route.required.action}:${route.required.resource}`;
  return session.privileges.includes(key);
}

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  if (AUTH_BYPASS || OPEN_PREFIXES.some((p) => matchesPrefix(pathname, p))) {
    return NextResponse.next();
  }

  const session = decodeSession(req.cookies.get(SESSION_COOKIE)?.value);

  if (isPublic(pathname)) {
    // Signed-in users have no reason to see the login screen.
    if (session && matchesPrefix(pathname, "/auth")) {
      return NextResponse.redirect(new URL(DEFAULT_AUTHED_PATH, req.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    const login = new URL(LOGIN_PATH, req.url);
    login.searchParams.set("next", `${pathname}${search}`);
    const res = NextResponse.redirect(login);
    // Drop a garbled cookie so it can't keep failing to parse.
    if (req.cookies.has(SESSION_COOKIE)) res.cookies.delete(SESSION_COOKIE);
    return res;
  }

  if (!canAccess(pathname, session)) {
    return NextResponse.redirect(new URL("/403", req.url));
  }

  return NextResponse.next();
}

export const config = {
  // Skip API routes, Next internals and static files (anything with an extension).
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.[\\w]+$).*)"],
};

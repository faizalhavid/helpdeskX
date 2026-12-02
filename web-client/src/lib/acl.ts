import { ActionType } from "../types/auth";
import { User } from "../types/user";
import { normalizePrivileges } from "./session";

const SUPER_ADMIN = "ROLE_SUPER_ADMIN";

/** Client-side UI gate. Mirrors `proxy.ts`; the API remains the real authority. */
export function hasPrivilege(user: User | null, action: ActionType, resource: string): boolean {
  if (!user) return false;
  if (user.role === SUPER_ADMIN) return true;
  return normalizePrivileges(user.privileges).includes(`${action}:${resource}`.toUpperCase());
}

export function hasRole(user: User | null, allowedRoles: string[]): boolean {
  if (!user || !user.role) return false;
  return allowedRoles.includes(user.role);
}

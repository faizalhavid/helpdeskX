/**
 * Shared UI state for any data-bearing component, mirroring the Stitch
 * "UX States & Edge Cases Matrix":
 *   default → populated        loading → skeleton / hydration
 *   empty   → nothing to show  error   → request failed (offer retry)
 * Callers map their data layer (e.g. TanStack Query) onto this one prop.
 */
export type ViewStatus = "default" | "loading" | "empty" | "error";

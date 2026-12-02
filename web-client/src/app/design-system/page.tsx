import type { Metadata } from "next";
import { Showcase } from "@/components/showcase/showcase";

export const metadata: Metadata = {
  title: "Design system",
  description: "HelpdeskX tokens, UI primitives and sliced feature components.",
};

/** Showcase only — not an application feature route. */
export default function DesignSystemPage() {
  return <Showcase />;
}

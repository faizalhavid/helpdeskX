import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const avatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center rounded-md bg-primary font-semibold text-primary-foreground",
  {
    variants: {
      size: {
        sm: "size-6 text-label-sm",
        md: "size-8 text-label-md",
        lg: "size-10 text-body-md",
      },
      tone: {
        solid: "bg-primary text-primary-foreground",
        soft: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: { size: "md", tone: "solid" },
  },
);

export interface AvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {
  /** Full name; initials are derived from it. */
  name: string;
  /** Presence dot (teal online / grey offline). Omit to hide. */
  presence?: "online" | "offline";
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

/** Square-ish (4px) initials avatar — no remote images needed for the UI layer. */
export function Avatar({ name, size, tone, presence, className, ...props }: AvatarProps) {
  return (
    <span
      role="img"
      aria-label={name}
      className={cn(avatarVariants({ size, tone }), className)}
      {...props}
    >
      {initials(name)}
      {presence && (
        <span
          aria-hidden
          className={cn(
            "absolute -bottom-0.5 -right-0.5 size-2 rounded-full border border-card",
            presence === "online" ? "bg-accent" : "bg-muted-foreground/50",
          )}
        />
      )}
    </span>
  );
}

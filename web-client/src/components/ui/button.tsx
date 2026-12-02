import { cva, type VariantProps } from "class-variance-authority";
import { Loading03Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-transparent",
    "text-body-md font-medium transition-colors select-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:border-ring",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        /** Primary solid (#202B36). */
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
        /** Secondary neutral: white with hairline border. */
        secondary:
          "bg-secondary text-secondary-foreground border-border hover:bg-background",
        /** Accent teal: incident resolution / workflow commits only. */
        accent: "bg-accent text-accent-foreground hover:bg-accent-hover",
        /** Destructive red. */
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-hover",
        /** Quiet text button for toolbars. */
        ghost: "text-foreground hover:bg-muted",
      },
      size: {
        compact: "h-7 px-3 text-body-sm",
        regular: "h-8 px-4",
        base: "h-9 px-4",
        icon: "size-8 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "regular" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Shows a spinner and disables interaction. */
  loading?: boolean;
  /** Optional leading icon (hugeicons data). */
  leadingIcon?: React.ComponentProps<typeof Icon>["icon"];
  /** Optional trailing icon (hugeicons data). */
  trailingIcon?: React.ComponentProps<typeof Icon>["icon"];
}

export function Button({
  className,
  variant,
  size,
  loading = false,
  leadingIcon,
  trailingIcon,
  disabled,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {loading ? (
        <Icon icon={Loading03Icon} size={14} className="animate-spin" />
      ) : (
        leadingIcon && <Icon icon={leadingIcon} size={14} />
      )}
      {children}
      {!loading && trailingIcon && <Icon icon={trailingIcon} size={14} />}
    </button>
  );
}

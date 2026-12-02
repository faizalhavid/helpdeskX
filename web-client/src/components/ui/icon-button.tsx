import { cn } from "@/lib/utils";
import { Icon, type IconProps } from "./icon";

export interface IconButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "children"> {
  icon: IconProps["icon"];
  /** Required accessible name (also used as the tooltip). */
  label: string;
  /** `lg` is a 44px touch target for mobile. */
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "secondary" | "solid";
}

const sizes = { sm: "size-7", md: "size-8", lg: "size-11" } as const;
const variants = {
  ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
  secondary: "border-border bg-card text-foreground hover:bg-background",
  solid: "bg-primary text-primary-foreground hover:bg-primary-hover",
} as const;

export function IconButton({
  icon,
  label,
  size = "md",
  variant = "ghost",
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md border border-transparent transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
        "disabled:pointer-events-none disabled:opacity-50",
        sizes[size],
        variants[variant],
        className,
      )}
      {...props}
    >
      <Icon icon={icon} size={size === "lg" ? 20 : 16} />
    </button>
  );
}

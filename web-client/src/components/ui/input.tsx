import { cn } from "@/lib/utils";
import { controlClasses } from "./field";
import { Icon } from "./icon";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Icon rendered inside the control on the left. */
  leadingIcon?: React.ComponentProps<typeof Icon>["icon"];
  /** Arbitrary node rendered inside the control on the right (icon button, kbd hint…). */
  trailing?: React.ReactNode;
  /** Render monospace tabular text (ticket ids, hostnames). */
  mono?: boolean;
}

export function Input({
  className,
  leadingIcon,
  trailing,
  mono,
  ...props
}: InputProps) {
  const input = (
    <input
      className={cn(
        controlClasses,
        "h-8",
        mono && "mono-data",
        leadingIcon && "pl-8",
        trailing && "pr-9",
        className,
      )}
      {...props}
    />
  );

  if (!leadingIcon && !trailing) return input;

  return (
    <div className="relative">
      {leadingIcon && (
        <Icon
          icon={leadingIcon}
          size={14}
          className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
      )}
      {input}
      {trailing && (
        <div className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground">
          {trailing}
        </div>
      )}
    </div>
  );
}

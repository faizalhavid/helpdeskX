import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { controlClasses } from "./field";
import { Icon } from "./icon";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  options: SelectOption[];
  /** Disabled first option shown when no value is chosen. */
  placeholder?: string;
}

/** Native `<select>` with HelpdeskX chrome — keyboard & a11y behaviour for free. */
export function Select({
  options,
  placeholder,
  className,
  defaultValue,
  value,
  ...props
}: SelectProps) {
  // Uncontrolled + placeholder: start on the empty option.
  const resolvedDefault =
    value === undefined && defaultValue === undefined && placeholder
      ? ""
      : defaultValue;

  return (
    <div className="relative">
      <select
        value={value}
        defaultValue={resolvedDefault}
        className={cn(controlClasses, "h-8 appearance-none pr-8", className)}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
      <Icon
        icon={ArrowDown01Icon}
        size={14}
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}

import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { cn } from "@/lib/utils";

export interface IconProps extends Omit<React.SVGAttributes<SVGSVGElement>, "ref"> {
  /** Icon data from `@hugeicons/core-free-icons`. */
  icon: IconSvgElement;
  /** Pixel size. Design system uses 14 or 16. */
  size?: 12 | 14 | 16 | 18 | 20 | 24;
  /** Stroke width. Design system standard is 1.75. */
  strokeWidth?: number;
}

/** Thin wrapper that applies the HelpdeskX icon standard (line, 1.75 stroke). */
export function Icon({
  icon,
  size = 16,
  strokeWidth = 1.75,
  className,
  ...props
}: IconProps) {
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}

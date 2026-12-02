import { cn } from "@/lib/utils";
import { controlClasses } from "./field";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Render monospace text (work notes, terminal output). */
  mono?: boolean;
}

export function Textarea({ className, mono, rows = 4, ...props }: TextareaProps) {
  return (
    <textarea
      rows={rows}
      className={cn(
        controlClasses,
        "min-h-20 resize-y py-2",
        mono && "mono-data",
        className,
      )}
      {...props}
    />
  );
}

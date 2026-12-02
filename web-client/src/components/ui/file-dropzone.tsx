"use client";

import { useRef } from "react";
import { Attachment01Icon, Cancel01Icon, CloudUploadIcon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

export interface AttachedFile {
  name: string;
  /** Human size, e.g. `4.2 MB`. */
  sizeLabel: string;
  /** Per-file validation error (e.g. “.exe is not allowed”). */
  error?: string;
}

export interface FileDropzoneProps {
  files: AttachedFile[];
  /** Called with the raw `File`s picked; the caller validates/uploads. */
  onFilesSelected: (files: File[]) => void;
  onRemove: (index: number) => void;
  accept?: string;
  /** Hint line, e.g. “Supports .PNG, .JPG, .LOG, .TXT · Max 25MB”. */
  hint?: string;
  /** Mobile copy: “Tap to attach logs or take photo”. */
  prompt?: string;
  multiple?: boolean;
  disabled?: boolean;
  className?: string;
}

/** Click/tap-to-attach area plus attached-file chips with inline errors. */
export function FileDropzone({
  files,
  onFilesSelected,
  onRemove,
  accept,
  hint,
  prompt = "Attach logs or drop files here",
  multiple = true,
  disabled,
  className,
}: FileDropzoneProps) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => ref.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (!disabled) onFilesSelected(Array.from(e.dataTransfer.files));
        }}
        className={cn(
          "flex min-h-24 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-input bg-muted/40 px-4 py-5 text-center transition-colors",
          "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50",
        )}
      >
        <span className="flex size-9 items-center justify-center rounded-md bg-card text-accent">
          <Icon icon={CloudUploadIcon} size={18} />
        </span>
        <span className="text-body-md font-medium">{prompt}</span>
        {hint && <span className="text-body-sm text-muted-foreground">{hint}</span>}
      </button>
      <input
        ref={ref}
        type="file"
        hidden
        multiple={multiple}
        accept={accept}
        onChange={(e) => {
          onFilesSelected(Array.from(e.target.files ?? []));
          e.target.value = "";
        }}
      />
      {files.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`}>
              <div
                className={cn(
                  "flex items-center gap-2 rounded-md border px-2.5 py-1.5",
                  f.error ? "border-destructive bg-notice-danger-bg" : "border-border bg-card",
                )}
              >
                <Icon icon={Attachment01Icon} size={14} className={f.error ? "text-destructive" : "text-muted-foreground"} />
                <span className={cn("mono-data flex-1 truncate", f.error && "text-destructive")}>{f.name}</span>
                <span className="mono-data text-muted-foreground">{f.sizeLabel}</span>
                <button
                  type="button"
                  aria-label={`Remove ${f.name}`}
                  onClick={() => onRemove(i)}
                  className="rounded-sm p-0.5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
                >
                  <Icon icon={Cancel01Icon} size={14} />
                </button>
              </div>
              {f.error && <p className="mt-1 text-body-sm text-destructive">{f.error}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

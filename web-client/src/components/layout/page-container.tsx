import { cn } from "@/lib/utils";

export interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `frame` = 1600px operational max width, `narrow` = forms / auth, `full` = no cap. */
  width?: "frame" | "narrow" | "full";
}

const widths = {
  frame: "max-w-frame",
  narrow: "max-w-3xl",
  full: "max-w-none",
} as const;

/** Centered content frame with consistent responsive gutters (16px → 24px). */
export function PageContainer({
  width = "frame",
  className,
  ...props
}: PageContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-4 md:px-6", widths[width], className)}
      {...props}
    />
  );
}

export interface SectionWrapperProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Right-aligned actions next to the title. */
  actions?: React.ReactNode;
  /** Small mono eyebrow, e.g. `SEC:TOKENS-CORE`. */
  eyebrow?: string;
}

/** Vertical page section with a standard heading row and spacing rhythm. */
export function SectionWrapper({
  title,
  description,
  actions,
  eyebrow,
  className,
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <section className={cn("flex flex-col gap-3 py-5", className)} {...props}>
      {(title || actions) && (
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            {eyebrow && (
              <p className="mono-data text-label-sm uppercase text-muted-foreground">
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-headline-lg">{title}</h2>}
            {description && (
              <p className="mt-0.5 text-body-md text-muted-foreground">{description}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </header>
      )}
      {children}
    </section>
  );
}

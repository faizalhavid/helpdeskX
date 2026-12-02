import Image from "next/image";

/** Left half of the split auth layout: operations imagery, brand mark and trust indicators. */
export function AuthBrandPanel() {
  return (
    <aside className="relative flex min-h-[380px] w-full shrink-0 flex-col justify-between gap-10 overflow-hidden border-b border-border/20 bg-[#0e1720] p-6 text-white sm:p-10 lg:min-h-screen lg:w-[46%] lg:border-b-0 lg:border-r lg:p-12">
      {/* Background imagery + overlays */}
      <div aria-hidden className="absolute inset-0 z-0">
        <Image
          src="/auth/hero.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0e1720] via-[#0e1720]/75 to-[#0e1720]/90" />
        <div className="absolute inset-0 bg-primary/30 mix-blend-multiply" />
      </div>

      {/* Brand mark */}
      <div className="relative z-10 flex items-center gap-2.5">
        <span
          aria-hidden
          className="mono-data flex size-8 items-center justify-center rounded-md bg-accent text-label-md font-bold tracking-tighter text-accent-foreground"
        >
          HX
        </span>
        <span className="text-headline-md">HelpdeskX</span>
        <span className="mono-data rounded-sm border border-[#38485d]/40 bg-[#1b2b3f] px-1.5 py-0.5 text-label-sm text-[#8792a0]">
          v4.8.2
        </span>
      </div>

      {/* Statement */}
      <div className="relative z-10 max-w-110">
        <p className="mono-data mb-3 inline-flex items-center gap-1.5 rounded-sm border border-accent/40 bg-accent/20 px-2 py-0.5 text-label-sm uppercase text-[#a1f1e7]">
          <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-accent" />
          Core dispatch console
        </p>
        <h2 className="mb-2.5 text-2xl sm:text-3xl sm:leading-9 font-semibold tracking-tight">
          Clarity under pressure.
        </h2>
        <p className="text-body-lg text-[#b7c8e1]">
          A calm, precise operational workspace for IT incident triage, telemetry response, and
          systems reliability.
        </p>
      </div>

      {/* Telemetry & trust */}
      <div className="relative z-10 flex flex-col gap-2.5 border-t border-white/10 pt-6">
        <p className="mono-data flex flex-wrap items-center gap-x-2 gap-y-1 text-label-sm text-[#a1f1e7]/90">
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            US-EAST-1 Active
          </span>
          <span aria-hidden className="text-[#8792a0]">/</span>
          <span className="text-white/80">99.98% System Uptime</span>
          <span aria-hidden className="text-[#8792a0]">/</span>
          <span className="text-white/70">Shift: L1/L2 High-Urgency Dispatch</span>
        </p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-label-sm text-[#8792a0]">
          <span>SOC2 Type II Certified</span>
          <span aria-hidden>•</span>
          <span>ISO 27001 Compliant</span>
          <span aria-hidden>•</span>
          <span>FIDO2 WebAuthn Enforced</span>
        </p>
      </div>
    </aside>
  );
}

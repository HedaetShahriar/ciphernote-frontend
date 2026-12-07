import { IconLogin2 } from "@tabler/icons-react";

export function AuthLoading() {
  return (
    <div
      aria-label="Checking your session"
      role="status"
      className="animate-fade"
    >
      <div className="flex items-center gap-3">
        <span className="relative grid size-10 place-items-center">
          <span className="absolute inset-0 rounded-full border border-cream/15" />
          <span className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-lime" />
          <IconLogin2 size={16} stroke={1.7} className="text-cream/55" />
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cream/55">
          Checking your session
        </p>
      </div>
      <div className="mt-10 space-y-3">
        <div className="h-2.5 w-24 rounded-full bg-cream/10" />
        <div className="h-9 w-3/4 rounded-lg bg-cream/[0.07]" />
        <div className="h-4 w-full rounded-md bg-cream/[0.05]" />
      </div>
      <div className="mt-8 space-y-4">
        <div className="h-12 rounded-xl border border-cream/10 bg-cream/[0.035]" />
        <div className="h-12 rounded-xl border border-cream/10 bg-cream/[0.035]" />
        <div className="h-12 rounded-xl bg-cream/10" />
      </div>
      <span className="sr-only">Checking your session…</span>
    </div>
  );
}

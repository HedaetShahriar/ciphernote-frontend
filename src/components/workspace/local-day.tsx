import { formatDay } from "@/lib/format";

export function LocalDay() {
  return (
    <span
      suppressHydrationWarning
      className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground sm:inline tnum"
    >
      {formatDay(new Date().toISOString())}
    </span>
  );
}

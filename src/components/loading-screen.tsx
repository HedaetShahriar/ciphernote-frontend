"use client";

import { IconAlertTriangle } from "@tabler/icons-react";

import { BrandMark } from "./brand";
import { Button } from "./ui-kit";

export function FullScreenLoader({ label }: { label: string }) {
  return (
    <div className="grain-paper flex min-h-[100svh] flex-col items-center justify-center px-6">
      <div className="relative grid place-items-center">
        <span className="absolute size-20 animate-spin rounded-full border border-line-strong/50 border-t-forest" />
        <BrandMark />
      </div>
      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

export function FullScreenError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="grain-paper flex min-h-[100svh] items-center justify-center px-6">
      <div className="w-full max-w-md rounded-[1.5rem] border border-line bg-paper-raised p-8 shadow-[0_30px_80px_-50px_rgba(16,43,35,0.4)]">
        <span className="grid size-12 place-items-center rounded-full bg-danger-soft text-danger">
          <IconAlertTriangle size={21} stroke={1.7} />
        </span>
        <h1 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-ink">
          Can&apos;t reach the API.
        </h1>
        <p className="mt-3 text-sm leading-6 text-ink-soft">{message}</p>
        <Button className="mt-6 w-full" onClick={onRetry}>
          Try again
        </Button>
        <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
          Check the API connection and try again
        </p>
      </div>
    </div>
  );
}

"use client";

import { RouteError } from "@/components/route-error";

export default function AppError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main className="grain-paper flex min-h-[100svh] items-center justify-center px-6">
      <RouteError error={error} retry={retry} />
    </main>
  );
}

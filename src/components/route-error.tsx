"use client";

import { ErrorNotice } from "@/components/ui-kit";

export function RouteError({
  title = "Something went wrong",
  error,
  retry,
}: {
  title?: string;
  error: unknown;
  retry: () => void;
}) {
  const message =
    error instanceof Error && error.message
      ? error.message
      : "The page could not be loaded. Please try again.";

  return (
    <div className="py-6">
      <ErrorNotice
        title={title}
        message={message}
        onRetry={retry}
        className="mx-auto max-w-2xl"
      />
    </div>
  );
}

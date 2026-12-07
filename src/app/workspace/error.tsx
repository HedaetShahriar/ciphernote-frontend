"use client";

import { RouteError } from "@/components/route-error";

export default function WorkspaceError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <RouteError
      title="Couldn't load this workspace page"
      error={error}
      retry={retry}
    />
  );
}

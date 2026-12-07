"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import {
  FullScreenError,
  FullScreenLoader,
} from "@/components/loading-screen";
import { WorkspaceShell } from "@/components/workspace-shell";
import { useAuth } from "@/lib/auth-context";

export function WorkspaceGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, status, error, retry } = useAuth();

  useEffect(() => {
    if (status === "guest") {
      router.replace("/");
    }
  }, [router, status]);

  if (status === "loading") {
    return <FullScreenLoader label="Loading workspace" />;
  }

  if (status === "error") {
    return (
      <FullScreenError
        message={error ?? "Ciphernote could not verify your session."}
        onRetry={() => void retry()}
      />
    );
  }

  if (status === "guest" || !user) {
    return <FullScreenLoader label="Redirecting to sign in" />;
  }

  return <WorkspaceShell user={user}>{children}</WorkspaceShell>;
}

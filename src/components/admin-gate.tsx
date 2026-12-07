"use client";

import { IconLock } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/lib/auth-context";

import { Button } from "./ui-kit";

export function AdminGate({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();

  if (user?.role === "Admin") return children;

  return (
    <div className="flex flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-line-strong/80 px-6 py-24 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-paper-deep text-forest">
        <IconLock size={23} stroke={1.6} />
      </span>
      <h1 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-ink">
        Admins only.
      </h1>
      <p className="mt-2 max-w-sm text-sm leading-6 text-ink-soft">
        This page is only available to administrators.
      </p>
      <Button
        variant="secondary"
        className="mt-6"
        onClick={() => router.push("/workspace/notes")}
      >
        Back to notes
      </Button>
    </div>
  );
}

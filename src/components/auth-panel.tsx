"use client";

import {
  IconAlertTriangle,
  IconArrowRight,
  IconX,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useAuth } from "@/lib/auth-context";

import { Brand } from "./brand";
import { Seal } from "./seal";
import { useToast } from "./toast";
import {
  Avatar,
  Badge,
  Button,
  IconButton,
  cn,
} from "./ui-kit";
import { AuthForm, type AuthMode } from "./auth/auth-form";
import { AuthLoading } from "./auth/auth-loading";

export function AuthPanel({
  mode,
  onModeChange,
  onClose,
  className,
}: {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onClose?: () => void;
  className?: string;
}) {
  const router = useRouter();
  const { user, status, error, logout, retry } = useAuth();
  const { toast } = useToast();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    await logout();
    setSigningOut(false);
    toast({
      title: "Signed out",
      description: "Your session has ended.",
      tone: "info",
    });
  };

  return (
    <aside
      id="access"
      className={cn(
        "on-dark grain-dark relative flex min-h-[40rem] overflow-hidden text-cream lg:min-h-full",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-40 -right-40 size-[28rem] text-cream opacity-[0.09]">
          <Seal />
        </div>
      </div>
      <div className="relative z-10 flex w-full flex-col px-6 py-6 sm:px-10 lg:px-12 lg:py-8">
        {onClose ? (
          <div className="sticky top-0 z-30 -mx-6 -mt-6 flex items-center justify-between gap-4 bg-forest/95 px-6 py-4 backdrop-blur sm:-mx-10 sm:px-10">
            <Brand tone="dark" />
            <IconButton
              tone="onDark"
              label="Close"
              onClick={onClose}
              tooltip={false}
            >
              <IconX size={16} stroke={1.8} />
            </IconButton>
          </div>
        ) : null}

        <div className="mx-auto flex w-full max-w-[25rem] flex-1 flex-col justify-center py-5 sm:py-8 lg:py-10">
          {status === "loading" ? <AuthLoading /> : null}

          {status === "error" ? (
            <div className="animate-rise">
              <span className="grid size-12 place-items-center rounded-full border border-[#e9957f]/30 bg-[#5a2a1e]/50 text-[#ffcab9]">
                <IconAlertTriangle size={21} stroke={1.7} />
              </span>
              <h2 className="mt-6 text-[2rem] font-semibold leading-[1.02] tracking-[-0.04em] text-cream sm:text-[2.2rem]">
                Can&apos;t reach the API.
              </h2>
              <p className="mt-3 text-sm leading-6 text-cream/55">
                {error ?? "Ciphernote could not verify your session."}
              </p>
              <Button
                variant="accent"
                size="lg"
                className="mt-7 w-full justify-between"
                onClick={() => void retry()}
                iconRight={<IconArrowRight size={18} stroke={1.8} />}
              >
                Try again
              </Button>
              <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-cream/55">
                Check that the backend is running
              </p>
            </div>
          ) : null}

          {status === "authenticated" && user ? (
            <div className="animate-rise">
              <h2 className="text-[2rem] font-semibold leading-[0.98] tracking-[-0.045em] text-cream sm:text-[2.5rem]">
                You&apos;re signed in.
              </h2>
              <p className="mt-3 text-sm leading-6 text-cream/55">
                Signed in as {user.email}.
              </p>

              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-cream/10 bg-cream/[0.045] p-4">
                <Avatar name={user.name} size="lg" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-cream">
                    {user.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-cream/55">
                    {user.role}
                  </p>
                </div>
                <Badge tone="admin" className="bg-lime text-forest">
                  {user.role}
                </Badge>
              </div>

              <div className="mt-6 grid gap-2">
                <Button
                  variant="accent"
                  size="lg"
                  className="w-full justify-between"
                  onClick={() => router.push("/workspace/notes")}
                  iconRight={<IconArrowRight size={18} stroke={1.8} />}
                >
                  Open workspace
                </Button>
                <Button
                  variant="onDark"
                  size="md"
                  className="w-full"
                  onClick={() => void handleSignOut()}
                  loading={signingOut}
                >
                  Sign out
                </Button>
              </div>
            </div>
          ) : null}

          {status === "guest" ? (
            <AuthForm mode={mode} onModeChange={onModeChange} />
          ) : null}
        </div>
      </div>
    </aside>
  );
}

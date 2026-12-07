"use client";

import { IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth-context";

import { AuthPanel } from "./auth-panel";
import type { AuthMode } from "./auth/auth-form";
import { Brand } from "./brand";
import { Avatar, Button } from "./ui-kit";

export function Landing() {
  const { user, status } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [authOpen, setAuthOpen] = useState(false);
  const authenticated = status === "authenticated" && Boolean(user);

  const openAccess = (nextMode: AuthMode) => {
    setMode(nextMode);

    if (window.innerWidth < 1024) {
      setAuthOpen(true);
    }
  };

  return (
    <div className="h-svh overflow-hidden lg:grid lg:grid-cols-2">
      <section className="relative flex h-svh flex-col overflow-hidden px-6 pb-6 pt-6 sm:px-10 lg:px-10 lg:pb-8 lg:pt-8 xl:px-14">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-paper-raised/70 to-transparent" />

        <header className="relative z-10 flex items-center justify-between gap-4">
          <Brand />
          {authenticated && user ? (
            <Button asChild variant="secondary" size="md" className="pl-2.5">
              <Link href="/workspace/notes">
                <Avatar name={user.name} size="sm" />
                Open workspace
                <IconArrowUpRight size={14} stroke={1.8} />
              </Link>
            </Button>
          ) : (
            <button
              type="button"
              onClick={() => openAccess("login")}
              className="inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink lg:hidden"
            >
              Sign in
              <IconArrowUpRight size={14} stroke={1.8} />
            </button>
          )}
        </header>

        <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-center gap-10 py-7 lg:gap-12 lg:py-8">
          <div>
            <h1 className="animate-rise text-[clamp(3rem,min(5.6vw,9.4vh),5.2rem)] font-semibold leading-[0.97] tracking-[-0.055em] text-ink">
              Write it down.
              <span className="mt-1 block pb-1">
                Keep it{" "}
                <span
                  className="inline"
                  style={{
                    backgroundImage:
                      "linear-gradient(transparent 72%, var(--lime) 72%, var(--lime) 92%, transparent 92%)",
                    boxDecorationBreak: "clone",
                    WebkitBoxDecorationBreak: "clone",
                  }}
                >
                  yours.
                </span>
              </span>
            </h1>

            <p className="animate-rise mt-5 text-pretty text-[15px] leading-6 text-ink-soft sm:text-base sm:leading-7">
              A workspace for notes, a journal, and the people you write with.
            </p>
          </div>

          <div
            className="landing-art animate-rise relative h-[clamp(15rem,24vh,17rem)] w-full select-none"
            aria-hidden="true"
          >
            <div className="absolute left-0 top-7 h-[11.5rem] w-[78%] -rotate-[4deg] rounded-2xl border border-forest/10 bg-sage-soft/80 p-5">
              <div className="h-2 w-20 rounded-full bg-forest/15" />
              <div className="mt-4 h-1.5 w-11/12 rounded-full bg-forest/10" />
              <div className="mt-2 h-1.5 w-4/5 rounded-full bg-forest/10" />
              <div className="mt-2 h-1.5 w-2/3 rounded-full bg-forest/10" />
            </div>

            <div className="absolute right-0 top-3 h-[11.5rem] w-[74%] rotate-[3deg] rounded-2xl border border-line-strong/60 bg-[#e8e0d1] p-5">
              <div className="h-1.5 w-16 rounded-full bg-ink/10" />
              <div className="mt-4 h-1.5 w-10/12 rounded-full bg-ink/10" />
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-ink/10" />
            </div>

            <div className="animate-float absolute inset-x-0 bottom-0 -rotate-[1.2deg] rounded-2xl border border-line-strong/80 bg-paper-raised p-5 shadow-[0_28px_60px_-36px_rgba(16,43,35,0.55)] sm:p-6">
              <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.18em] text-muted-foreground">
                <span>Note / Planning</span>
                <span>Draft</span>
              </div>

              <p className="mt-3 font-serif text-[1.65rem] leading-[1.08] tracking-[-0.01em] text-ink sm:text-[1.85rem]">
                Q3 planning
              </p>

              <ul className="mt-3 space-y-1.5 font-serif text-[13.5px] leading-6 text-ink-soft">
                <li className="flex gap-2">
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-forest/45" />
                  Move the release to Thursday.
                </li>
                <li className="flex gap-2">
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-forest/45" />
                  Ask Priya to review onboarding.
                </li>
                <li className="flex gap-2">
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-forest/45" />
                  Keep the changelog short.
                </li>
              </ul>

              <div className="mt-4 flex items-center justify-between border-t border-line/80 pt-3 font-mono text-[8px] uppercase tracking-[0.18em] text-muted-foreground">
                <span>Today</span>
                <span>3 items</span>
              </div>
            </div>
          </div>

        </div>

        <footer className="flex shrink-0 items-center justify-between gap-4 border-t border-line pt-4 text-[11px] text-muted-foreground">
          <span>© 2026 Ciphernote</span>
          <span className="hidden sm:inline">Notes · Journal</span>
        </footer>
      </section>

      <div className="hidden h-svh lg:block">
        <AuthPanel
          mode={mode}
          onModeChange={setMode}
          className="h-svh overflow-hidden"
        />
      </div>

      <Dialog open={authOpen} onOpenChange={setAuthOpen}>
        <DialogContent
          showCloseButton={false}
          className="h-[100svh] max-h-none w-screen max-w-none rounded-none border-0 bg-forest p-0 ring-0 sm:max-w-none"
        >
          <DialogTitle className="sr-only">Ciphernote access</DialogTitle>
          <DialogDescription className="sr-only">
            Sign in to your account or create a new one.
          </DialogDescription>
          <AuthPanel
            mode={mode}
            onModeChange={setMode}
            onClose={() => setAuthOpen(false)}
            className="scroll-slim h-full min-h-full overflow-y-auto"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

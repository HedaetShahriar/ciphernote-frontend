import { IconArrowLeft, IconLock } from "@tabler/icons-react";
import Link from "next/link";

import { Brand } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="grain-paper flex min-h-[100svh] flex-col px-6 py-6 sm:px-10 sm:py-8">
      <header>
        <Brand href="/" />
      </header>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-16">
        <span className="grid size-14 place-items-center rounded-2xl bg-paper-deep text-forest">
          <IconLock size={23} stroke={1.6} />
        </span>
        <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          404
        </p>
        <h1 className="mt-4 text-[clamp(2.8rem,7vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.05em] text-ink">
          Page not found.
        </h1>
        <p className="mt-5 max-w-md text-[15px] leading-6 text-ink-soft">
          The address doesn&apos;t match a page, note, or post.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "inline-flex",
            )}
          >
            <IconArrowLeft size={16} stroke={1.8} />
            Back to Ciphernote
          </Link>
        </div>
      </main>

      <footer className="flex items-center justify-between border-t border-line pt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>Ciphernote</span>
        <span>Notes · Journal</span>
      </footer>
    </div>
  );
}

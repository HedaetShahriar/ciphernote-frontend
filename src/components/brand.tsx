import Link from "next/link";

import { cn } from "@/lib/utils";

export function BrandMark({
  tone = "light",
  size = "md",
}: {
  tone?: "light" | "dark";
  size?: "sm" | "md";
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid shrink-0 place-items-center rounded-[0.65rem]",
        tone === "light" ? "bg-forest text-cream" : "bg-cream text-forest",
        size === "md" ? "size-9" : "size-8",
      )}
    >
      <span
        className={cn(
          "font-serif font-medium leading-none",
          size === "md" ? "text-[23px]" : "text-[20px]",
        )}
      >
        C
      </span>
      <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-lime ring-2 ring-paper" />
    </span>
  );
}

export function Brand({
  tone = "light",
  size = "md",
  href = "/",
  showWordmark = true,
  className,
}: {
  tone?: "light" | "dark";
  size?: "sm" | "md";
  href?: string;
  showWordmark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="Ciphernote home"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full transition-opacity hover:opacity-80",
        className,
      )}
    >
      <BrandMark tone={tone} size={size} />
      {showWordmark ? (
        <span
          className={cn(
            "text-[16px] font-semibold tracking-[-0.035em]",
            tone === "light" ? "text-ink" : "text-cream",
          )}
        >
          ciphernote
          <span className="text-lime-deep">.</span>
        </span>
      ) : null}
    </Link>
  );
}

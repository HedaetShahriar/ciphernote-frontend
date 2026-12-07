import { IconArrowUpRight } from "@tabler/icons-react";

import { Badge, cn } from "@/components/ui-kit";
import { formatDate } from "@/lib/format";
import type { Note } from "@/lib/types";

export function NoteCard({
  note,
  index,
  featured,
  ownerLabel,
  onOpen,
}: {
  note: Note;
  index: number;
  featured: boolean;
  ownerLabel?: string;
  onOpen: () => void;
}) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      }}
      aria-label={`Open note: ${note.title}`}
      style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
      className={cn(
        "animate-rise group relative flex min-h-[16.5rem] cursor-pointer flex-col rounded-[1.35rem] border p-6 text-left transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 focus-visible:-translate-y-1",
        featured
          ? "grain-dark border-forest text-cream shadow-[0_24px_60px_-40px_rgba(16,43,35,0.7)] hover:border-lime/35"
          : "border-line bg-paper-raised text-ink shadow-[0_18px_50px_-45px_rgba(16,43,35,0.4)] hover:border-line-strong hover:shadow-[0_26px_60px_-45px_rgba(16,43,35,0.5)]",
      )}
    >
      {featured ? (
        <Badge tone="accent" className="absolute right-5 top-5">
          Latest
        </Badge>
      ) : null}

      <h2
        className={cn(
          "line-clamp-3 font-serif leading-[1.08] tracking-[-0.01em]",
          featured
            ? "pr-20 text-[2rem] text-cream md:text-[2.5rem]"
            : "text-[1.7rem] text-ink",
        )}
      >
        {note.title}
      </h2>

      <p
        className={cn(
          "mt-3 line-clamp-3 text-[13px] leading-6",
          featured ? "max-w-xl text-cream/55" : "text-ink-soft/90",
        )}
      >
        {note.content}
      </p>

      <div
        className={cn(
          "mt-auto flex items-center justify-between gap-3 border-t pt-4 font-mono text-[8.5px] uppercase tracking-[0.14em]",
          featured
            ? "border-cream/12 text-cream/55"
            : "border-line text-muted-foreground",
        )}
      >
        <div className="flex items-center gap-3">
          <span>{formatDate(note.createdAt)}</span>
          {ownerLabel ? (
            <>
              <span
                className={cn(
                  "size-1 rounded-full",
                  featured ? "bg-cream/25" : "bg-line-strong",
                )}
              />
              <span>{ownerLabel}</span>
            </>
          ) : null}
        </div>
        <span
          className={cn(
            "grid size-7 place-items-center rounded-full border transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
            featured
              ? "border-cream/20 text-cream/60"
              : "border-line-strong text-muted-foreground",
          )}
        >
          <IconArrowUpRight size={13} stroke={1.8} />
        </span>
      </div>

      {featured ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 right-5 font-serif text-[7rem] leading-none text-cream/[0.045]"
        >
          ”
        </span>
      ) : null}
    </article>
  );
}

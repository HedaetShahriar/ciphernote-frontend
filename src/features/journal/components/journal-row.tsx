import { IconArrowUpRight } from "@tabler/icons-react";

import {
  formatDate,
  getPostAuthorName,
  readingTime,
  truncate,
} from "@/lib/format";
import type { Post } from "@/lib/types";

export function JournalRow({
  post,
  position,
  onOpen,
}: {
  post: Post;
  position: number;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-full flex-col gap-4 border-b border-line px-3 py-6 text-left transition-colors hover:bg-paper-raised sm:px-4 lg:flex-row lg:items-center"
    >
      <div className="flex w-28 shrink-0 items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
        <span className="text-lg text-ink/20 tnum">
          {String(position).padStart(2, "0")}
        </span>
        <span>{formatDate(post.createdAt)}</span>
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="font-serif text-[1.65rem] leading-[1.1] text-ink transition-colors group-hover:text-forest md:text-[1.9rem]">
          {post.title}
        </h2>
        <p className="mt-1.5 line-clamp-2 max-w-2xl text-[13px] leading-6 text-ink-soft/90">
          {truncate(post.content, 180)}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-5 font-mono text-[8.5px] uppercase tracking-[0.13em] text-muted-foreground">
        <span className="hidden sm:inline">{readingTime(post.content)}</span>
        <span className="hidden md:inline">
          {getPostAuthorName(post.author)}
        </span>
        <span className="grid size-8 place-items-center rounded-full border border-line-strong text-muted-foreground transition-[transform,border-color,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-forest/40 group-hover:text-forest">
          <IconArrowUpRight size={14} stroke={1.8} />
        </span>
      </div>
    </button>
  );
}

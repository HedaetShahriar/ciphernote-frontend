import { IconArrowUpRight, IconUsers } from "@tabler/icons-react";

import { Avatar, cn } from "@/components/ui-kit";
import { pluralize, titleCase } from "@/lib/format";
import type { InterestGroup } from "@/lib/types";

export function InterestCard({
  group,
  index,
  onOpen,
}: {
  group: InterestGroup;
  index: number;
  onOpen: () => void;
}) {
  const variant = index % 3;
  const dark = variant === 0;
  const sage = variant === 2;
  const preview = group.users.slice(0, 4);
  const remaining = group.userCount - preview.length;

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
      aria-label={`View members interested in ${group._id}`}
      style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
      className={cn(
        "animate-rise group relative flex min-h-[17rem] cursor-pointer flex-col rounded-[1.35rem] border p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 focus-visible:-translate-y-1",
        dark &&
          "grain-dark border-forest text-cream shadow-[0_24px_60px_-44px_rgba(16,43,35,0.65)] hover:border-lime/35",
        !dark &&
          sage &&
          "border-forest/10 bg-sage-soft text-ink shadow-[0_20px_50px_-45px_rgba(16,43,35,0.35)] hover:border-forest/25",
        !dark &&
          !sage &&
          "border-line bg-paper-raised text-ink shadow-[0_18px_50px_-45px_rgba(16,43,35,0.4)] hover:border-line-strong",
      )}
    >
      <div className="flex justify-end">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
            dark ? "bg-cream/10 text-cream/70" : "bg-paper/80 text-forest",
          )}
        >
          <IconUsers size={11} stroke={1.8} />
          {group.userCount}
        </span>
      </div>

      <h2
        className={cn(
          "mt-4 text-[2.3rem] font-semibold leading-[0.98] tracking-[-0.05em]",
          dark ? "text-cream" : "text-ink",
        )}
      >
        {titleCase(group._id)}
      </h2>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {preview.map((member) => (
          <span
            key={member._id}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full py-1 pl-1 pr-2.5 text-[11px]",
              dark
                ? "bg-cream/[0.07] text-cream/65"
                : "bg-paper/75 text-ink-soft",
            )}
          >
            <Avatar name={member.name} size="sm" className="size-6 text-[9px]" />
            {member.name.split(" ")[0]}
          </span>
        ))}
        {remaining > 0 ? (
          <span
            className={cn(
              "inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[9px]",
              dark
                ? "bg-cream/[0.07] text-cream/55"
                : "bg-paper/75 text-muted-foreground",
            )}
          >
            +{remaining}
          </span>
        ) : null}
      </div>

      <div
        className={cn(
          "mt-auto flex items-center justify-between gap-3 border-t pt-4 font-mono text-[8.5px] uppercase tracking-[0.14em]",
          dark
            ? "border-cream/12 text-cream/55"
            : "border-line/80 text-muted-foreground",
        )}
      >
        <span>{pluralize(group.userCount, "member")}</span>
        <span
          className={cn(
            "grid size-7 place-items-center rounded-full border transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
            dark
              ? "border-cream/20 text-cream/55"
              : "border-line-strong text-forest/60",
          )}
        >
          <IconArrowUpRight size={13} stroke={1.8} />
        </span>
      </div>
    </article>
  );
}

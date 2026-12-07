import { Skeleton } from "@/components/ui-kit";

export function PostSkeleton() {
  return (
    <div>
      <Skeleton className="h-3 w-56" />
      <Skeleton className="mt-7 h-14 w-11/12" />
      <Skeleton className="mt-2 h-14 w-3/4" />
      <div className="mt-8 flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <div>
          <Skeleton className="h-3 w-28" />
          <Skeleton className="mt-2 h-2 w-36" />
        </div>
      </div>
      <Skeleton className="mt-10 h-px w-full" />
      <div className="mt-8 grid gap-3">
        {[1, 2, 3, 4, 5, 6].map((line) => (
          <Skeleton
            key={line}
            className="h-4"
            style={{ width: `${line % 3 === 0 ? 72 : 100}%` }}
          />
        ))}
      </div>
    </div>
  );
}

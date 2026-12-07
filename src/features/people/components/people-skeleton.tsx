import { Skeleton } from "@/components/ui-kit";

export function PeopleSkeleton() {
  return (
    <div className="overflow-hidden rounded-[1.35rem] border border-line bg-paper-raised">
      {[1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          className="flex items-center gap-4 border-b border-line px-5 py-4 last:border-0"
        >
          <Skeleton className="size-10 rounded-full" />
          <div className="flex-1">
            <Skeleton className="h-3.5 w-40" />
            <Skeleton className="mt-2 h-2.5 w-56" />
          </div>
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="hidden h-6 w-40 rounded-full md:block" />
          <Skeleton className="size-8 rounded-full" />
        </div>
      ))}
    </div>
  );
}

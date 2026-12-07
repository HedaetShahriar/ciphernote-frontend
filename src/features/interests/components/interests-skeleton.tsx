import { Skeleton } from "@/components/ui-kit";

export function InterestsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div
          key={item}
          className="rounded-[1.35rem] border border-line bg-paper-raised p-6"
        >
          <Skeleton className="h-2.5 w-24" />
          <Skeleton className="mt-6 h-9 w-2/3" />
          <div className="mt-6 flex gap-2">
            <Skeleton className="h-7 w-20 rounded-full" />
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-7 w-16 rounded-full" />
          </div>
          <Skeleton className="mt-10 h-3 w-28" />
        </div>
      ))}
    </div>
  );
}

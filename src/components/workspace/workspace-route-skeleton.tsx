import { Skeleton } from "@/components/ui-kit";

export function WorkspaceRouteSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading workspace page">
      <div className="border-b border-line pb-8">
        <Skeleton className="h-12 w-56" />
        <Skeleton className="mt-4 h-4 w-full max-w-xl" />
      </div>
      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="rounded-[1.35rem] border border-line bg-paper-raised p-6"
          >
            <Skeleton className="h-8 w-4/5" />
            <Skeleton className="mt-3 h-3 w-full" />
            <Skeleton className="mt-2 h-3 w-3/4" />
            <Skeleton className="mt-10 h-3 w-28" />
          </div>
        ))}
      </div>
    </div>
  );
}

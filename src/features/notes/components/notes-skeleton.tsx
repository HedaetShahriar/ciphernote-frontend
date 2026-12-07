import { Skeleton } from "@/components/ui-kit";

export function NotesSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div
          key={item}
          className="rounded-[1.35rem] border border-line bg-paper-raised p-6"
        >
          <Skeleton className="h-2.5 w-20" />
          <Skeleton className="mt-6 h-8 w-4/5" />
          <Skeleton className="mt-2 h-8 w-3/5" />
          <Skeleton className="mt-5 h-3 w-full" />
          <Skeleton className="mt-2 h-3 w-4/5" />
          <Skeleton className="mt-8 h-3 w-32" />
        </div>
      ))}
    </div>
  );
}

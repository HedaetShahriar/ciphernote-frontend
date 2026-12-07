import { Skeleton } from "@/components/ui-kit";

export function JournalSkeleton() {
  return (
    <div className="border-t border-line">
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="border-b border-line px-3 py-6 sm:px-4">
          <div className="flex items-center gap-5">
            <Skeleton className="h-3 w-24" />
            <div className="flex-1">
              <Skeleton className="h-7 w-2/3" />
              <Skeleton className="mt-3 h-3 w-1/2" />
            </div>
            <Skeleton className="hidden size-8 rounded-full sm:block" />
          </div>
        </div>
      ))}
    </div>
  );
}

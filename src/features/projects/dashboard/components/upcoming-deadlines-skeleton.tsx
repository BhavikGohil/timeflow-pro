import { Skeleton } from "@/components/ui/skeleton";

export function UpcomingDeadlinesSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({
        length: 5,
      }).map((_, index) => (
        <div key={index} className="rounded-lg border p-4">
          <Skeleton className="h-5 w-1/3" />

          <Skeleton className="mt-3 h-4 w-1/4" />

          <div className="mt-4 flex gap-2">
            <Skeleton className="h-6 w-20" />

            <Skeleton className="h-6 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

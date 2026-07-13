import { Skeleton } from "@/components/ui/skeleton";

export function RecentActivitiesSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({
        length: 6,
      }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 rounded-lg border p-4"
        >
          <Skeleton className="size-10 rounded-full" />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-48" />

            <Skeleton className="h-4 w-32" />

            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

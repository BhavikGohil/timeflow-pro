import { Skeleton } from "@/components/ui/skeleton";

export function TimelineOverviewSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({
        length: 5,
      }).map((_, index) => (
        <div key={index} className="rounded-lg border p-5">
          <Skeleton className="h-5 w-52" />
          <Skeleton className="mt-3 h-3 w-24" />
          <Skeleton className="mt-5 h-3 w-full" />
          <Skeleton className="mt-4 h-4 w-40" />
        </div>
      ))}
    </div>
  );
}

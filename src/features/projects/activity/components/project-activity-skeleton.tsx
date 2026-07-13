import { Skeleton } from "@/components/ui/skeleton";

export function ProjectActivitySkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({
        length: 8,
      }).map((_, index) => (
        <div key={index} className="flex gap-4 rounded-lg border p-4">
          <Skeleton className="size-10 rounded-full" />

          <div className="flex-1 space-y-3">
            <Skeleton className="h-4 w-48" />

            <Skeleton className="h-3 w-full" />

            <Skeleton className="h-3 w-40" />
          </div>
        </div>
      ))}
    </div>
  );
}

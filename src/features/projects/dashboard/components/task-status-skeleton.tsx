import { Skeleton } from "@/components/ui/skeleton";

export function TaskStatusSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Skeleton className="mx-auto h-[320px] w-[320px] rounded-full" />

      <div className="space-y-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-14 w-full" />
        ))}
      </div>
    </div>
  );
}

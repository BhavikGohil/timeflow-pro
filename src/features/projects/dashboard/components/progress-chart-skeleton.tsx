import { Skeleton } from "@/components/ui/skeleton";

export function ProgressChartSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-40" />

      <Skeleton className="h-[350px] w-full rounded-lg" />
    </div>
  );
}

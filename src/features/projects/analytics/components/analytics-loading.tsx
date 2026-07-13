import { Skeleton } from "@/components/ui/skeleton";

export function AnalyticsLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-48" />

      <Skeleton className="h-[350px] w-full rounded-lg" />
    </div>
  );
}

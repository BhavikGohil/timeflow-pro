import { Skeleton } from "@/components/ui/skeleton";

import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface Props {
  rows?: number;
}

export function DashboardCardSkeleton({ rows = 5 }: Props) {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-44" />
      </CardHeader>

      <CardContent className="space-y-4">
        {Array.from({
          length: rows,
        }).map((_, index) => (
          <Skeleton key={index} className="h-12 w-full rounded-md" />
        ))}
      </CardContent>
    </Card>
  );
}

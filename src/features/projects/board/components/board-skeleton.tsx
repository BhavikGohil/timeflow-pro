"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function BoardSkeleton() {
  return (
    <div className="flex gap-6 overflow-x-auto">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="w-80 shrink-0 rounded-xl border p-4">
          <Skeleton className="mb-4 h-6 w-32" />

          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, card) => (
              <Skeleton key={card} className="h-36 rounded-lg" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

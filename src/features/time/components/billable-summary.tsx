"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { formatDuration } from "../lib/duration";
import { useTimeSummary } from "../hooks/use-time-summary";

interface Props {
  userId: string;
}

export function BillableSummary({ userId }: Props) {
  const { data, isLoading } = useTimeSummary({
    userId,
  });

  if (isLoading) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Billable Time</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="text-3xl font-bold">
          {formatDuration(data?.billableSeconds ?? 0)}
        </div>

        <p className="mt-2 text-sm text-muted-foreground">
          Total billable time
        </p>
      </CardContent>
    </Card>
  );
}

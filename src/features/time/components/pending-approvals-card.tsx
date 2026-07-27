"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { usePendingTimesheets } from "../hooks/use-pending-timesheets";

export default function PendingApprovalsCard() {
  const { data, isLoading } = usePendingTimesheets();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Approvals</CardTitle>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <div className="text-4xl font-bold">{data?.length ?? 0}</div>
        )}

        <p className="mt-2 text-sm text-muted-foreground">
          Timesheets waiting for manager approval
        </p>
      </CardContent>
    </Card>
  );
}

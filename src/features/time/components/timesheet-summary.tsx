"use client";

import { Card, CardContent } from "@/components/ui/card";

import { useTimesheetSummary } from "../hooks/use-timesheet-summary";

export function TimesheetSummary() {
  const { data, isLoading } = useTimesheetSummary();

  if (isLoading) {
    return null;
  }

  return (
    <div className="grid gap-4 md:grid-cols-4">
      <Card>
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">Entries</p>

          <h2 className="text-2xl font-bold">{data?.totalEntries}</h2>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">Total Hours</p>

          <h2 className="text-2xl font-bold">{data?.totalHours.toFixed(1)}</h2>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">Billable</p>

          <h2 className="text-2xl font-bold">
            {data?.billableHours.toFixed(1)}
          </h2>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">Pending</p>

          <h2 className="text-2xl font-bold">{data?.pendingApprovals}</h2>
        </CardContent>
      </Card>
    </div>
  );
}

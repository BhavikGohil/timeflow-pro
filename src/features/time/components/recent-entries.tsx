"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useTimeEntries } from "../hooks/use-time-entries";

function formatDuration(seconds: number) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);

  return `${hrs}h ${mins}m`;
}

export function RecentEntries() {
  const {
    data,
    isLoading,
  } = useTimeEntries({
    page: 1,
    limit: 5,
  });

  const entries = data?.data ?? [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Recent Entries
        </CardTitle>
      </CardHeader>

      <CardContent>
        {isLoading && (
          <p className="text-sm text-muted-foreground">
            Loading entries...
          </p>
        )}

        {!isLoading && entries.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No time entries found.
          </p>
        )}

        <div className="space-y-3">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between rounded-md border p-3"
            >
              <div>
                <p className="font-medium">
                  {entry.projectName}
                </p>

                <p className="text-sm text-muted-foreground">
                  {entry.taskName ?? "No Task"}
                </p>
              </div>

              <div className="text-sm font-medium">
                {formatDuration(entry.durationSeconds)}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
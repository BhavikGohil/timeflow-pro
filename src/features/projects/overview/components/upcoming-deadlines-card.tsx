"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Deadline {
  id: string;
  title: string;
  dueDate: string;
  priority: string;
}

interface UpcomingDeadlinesCardProps {
  deadlines: Deadline[];
}

export function UpcomingDeadlinesCard({
  deadlines,
}: UpcomingDeadlinesCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Deadlines</CardTitle>
      </CardHeader>

      <CardContent>
        {deadlines.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No upcoming deadlines.
          </p>
        ) : (
          <div className="space-y-4">
            {deadlines.map((task) => (
              <div key={task.id} className="border-b pb-3 last:border-0">
                <p className="font-medium">{task.title}</p>

                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{new Date(task.dueDate).toLocaleDateString()}</span>

                  <span>{task.priority}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

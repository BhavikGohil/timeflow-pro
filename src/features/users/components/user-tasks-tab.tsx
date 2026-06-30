"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
interface Task {
  id: string;
  name: string;
  status: string;
  priority: string;

  project: {
    id: string;
    name: string;
  };
}

interface Props {
  tasks: Task[];
}

export default function UserTasksTab({ tasks }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Assigned Tasks</CardTitle>
      </CardHeader>

      <CardContent>
        {tasks.length === 0 ? (
          <p className="text-muted-foreground">No tasks assigned.</p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between rounded-md border p-3"
              >
                <div>
                  <p className="font-medium">{task.name}</p>

                  <p className="text-sm text-muted-foreground">
                    {task.priority}
                  </p>
                </div>

                <span className="text-sm font-medium">{task.status}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

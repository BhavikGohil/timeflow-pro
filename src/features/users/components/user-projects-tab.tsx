"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Project {
  id: string;
  name: string;
  status: string;
}

interface Props {
  projects: Project[];
}

export default function UserProjectsTab({ projects }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Assigned Projects</CardTitle>
      </CardHeader>

      <CardContent>
        {projects.length === 0 ? (
          <p className="text-muted-foreground">No projects assigned.</p>
        ) : (
          <div className="space-y-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex items-center justify-between border-b pb-2"
              >
                <span className="font-medium">{project.name}</span>

                <span className="text-sm text-muted-foreground">
                  {project.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

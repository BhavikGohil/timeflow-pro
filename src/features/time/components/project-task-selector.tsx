"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Project {
  id: string;
  name: string;
}

interface Task {
  id: string;
  title: string;
}

interface Props {
  projects: Project[];

  tasks: Task[];

  projectId?: string;

  taskId?: string;

  onProjectChange: (id: string) => void;

  onTaskChange: (id: string) => void;
}

export function ProjectTaskSelector({
  projects,
  tasks,
  projectId,
  taskId,
  onProjectChange,
  onTaskChange,
}: Props) {
  return (
    <div className="space-y-3">
      <Select value={projectId} onValueChange={onProjectChange}>
        <SelectTrigger>
          <SelectValue placeholder="Select Project" />
        </SelectTrigger>

        <SelectContent>
          {projects.map((project) => (
            <SelectItem key={project.id} value={project.id}>
              {project.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={taskId} onValueChange={onTaskChange} disabled={!projectId}>
        <SelectTrigger>
          <SelectValue placeholder="Select Task" />
        </SelectTrigger>

        <SelectContent>
          {tasks.map((task) => (
            <SelectItem key={task.id} value={task.id}>
              {task.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ProjectOption {
  id: string;
  name: string;
}

interface Props {
  projects?: ProjectOption[];
  value?: string;
  onChange: (value: string | undefined) => void;
}

export function TimeEntryProjectFilter({
  projects = [],
  value,
  onChange,
}: Props) {
  return (
    <Select
      value={value ?? "all"}
      onValueChange={(value) => onChange(value === "all" ? undefined : value)}
    >
      <SelectTrigger className="w-[220px]">
        <SelectValue placeholder="All Projects" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="all">All Projects</SelectItem>

        {projects.map((project) => (
          <SelectItem key={project.id} value={project.id}>
            {project.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

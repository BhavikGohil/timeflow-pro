"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Assignee {
  id: string;
  name: string;
}

interface Props {
  assignees: Assignee[];
  value: string[];
  onChange(value: string[]): void;
}

export function AssigneeFilter({ assignees, value, onChange }: Props) {
  return (
    <Select
      value={value[0] ?? ""}
      onValueChange={(id) => onChange(id ? [id] : [])}
    >
      <SelectTrigger className="w-52">
        <SelectValue placeholder="Assignee" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="">All Assignees</SelectItem>

        {assignees.map((assignee) => (
          <SelectItem key={assignee.id} value={assignee.id}>
            {assignee.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
